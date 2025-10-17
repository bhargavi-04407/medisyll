'use server';

/**
 * @fileOverview Provides a medical avatar Q&A flow.
 *
 * - medicalAvatarQA - A function that provides answers to medical questions using a medical avatar.
 * - MedicalAvatarQAInput - The input type for the medicalAvatarQA function.
 * - MedicalAvatarQAOutput - The return type for the medicalAvatarQA function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import wav from 'wav';

const MedicalAvatarQAInputSchema = z.object({
  question: z.string().describe('The medical question to be answered.'),
});
export type MedicalAvatarQAInput = z.infer<typeof MedicalAvatarQAInputSchema>;

const MedicalAvatarQAOutputSchema = z.object({
  answer: z.string().describe('The answer from the medical avatar.'),
  accuracy: z.number().describe('The percentage of syllabus match for the answer.'),
  audio: z.string().optional().describe('The base64 encoded audio of the answer.'),
});
export type MedicalAvatarQAOutput = z.infer<typeof MedicalAvatarQAOutputSchema>;

export async function medicalAvatarQA(input: MedicalAvatarQAInput): Promise<MedicalAvatarQAOutput> {
  return medicalAvatarQAFlow(input);
}

const medicalAvatarQAPrompt = ai.definePrompt({
  name: 'medicalAvatarQAPrompt',
  input: {schema: MedicalAvatarQAInputSchema},
  output: {
    schema: z.object({
      answer: z.string().describe('The answer from the medical avatar.'),
      accuracy: z.number().describe('The percentage of syllabus match for the answer.'),
    }),
  },
  prompt: `You are a medical avatar that provides answers to medical questions.
  Provide accurate information and indicate the syllabus match percentage.

  Question: {{{question}}}

  Answer in a concise and informative way.
  Include the accuracy of the answer based on syllabus match percentage.
  `,
});

async function toWav(
    pcmData: Buffer,
    channels = 1,
    rate = 24000,
    sampleWidth = 2
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      const bufs: any[] = [];
      writer.on('error', reject);
      writer.on('data', function (d) {
        bufs.push(d);
      });
      writer.on('end', function () {
        resolve(Buffer.concat(bufs).toString('base64'));
      });
  
      writer.write(pcmData);
      writer.end();
    });
  }

const medicalAvatarQAFlow = ai.defineFlow(
  {
    name: 'medicalAvatarQAFlow',
    inputSchema: MedicalAvatarQAInputSchema,
    outputSchema: MedicalAvatarQAOutputSchema,
  },
  async (input) => {
    // 1. Generate the text-based answer first.
    const {output: textOutput} = await medicalAvatarQAPrompt(input);
    if (!textOutput) {
        throw new Error('Failed to generate a text response from the AI.');
    }
    
    try {
        // 2. Attempt to generate the audio for the answer.
        const { media } = await ai.generate({
            model: googleAI.model('gemini-2.5-flash-preview-tts'),
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Algenib' },
                },
              },
            },
            prompt: textOutput.answer,
        });

        // 3. If audio is successful, process and return it.
        if (media?.url) {
            const audioBuffer = Buffer.from(
                media.url.substring(media.url.indexOf(',') + 1),
                'base64'
            );
            const audioBase64 = await toWav(audioBuffer);

            return {
                ...textOutput,
                audio: `data:audio/wav;base64,${audioBase64}`,
            };
        }
    } catch (e) {
        // 4. If audio generation fails, log the error but still return the text response.
        console.error("Audio generation failed, returning text-only response:", e);
    }
    
    // 5. Return the text response if audio generation fails or returns no media.
    return {
        ...textOutput,
        audio: undefined
    };
  }
);
