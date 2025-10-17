'use server';

/**
 * @fileOverview Provides a medical avatar Q&A flow with text-to-speech.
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
  answerAudio: z.string().optional().describe('The audio version of the answer as a data URI.'),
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
  
      let bufs = [] as any[];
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
    const {output: textOutput} = await medicalAvatarQAPrompt(input);
    if (!textOutput) {
        throw new Error('Failed to generate a text response from the AI.');
    }

    try {
        const { media: audioMedia } = await ai.generate({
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

        if (audioMedia?.url) {
            const audioBuffer = Buffer.from(
                audioMedia.url.substring(audioMedia.url.indexOf(',') + 1),
                'base64'
            );
            const wavBase64 = await toWav(audioBuffer);
            // Return the response with the audio data
            return {
                ...textOutput,
                answerAudio: `data:audio/wav;base64,${wavBase64}`,
            };
        }
    } catch (e) {
        console.error('TTS generation failed, returning text-only response', e);
        // Fallback to returning only text if TTS fails
        return {
          ...textOutput,
          answerAudio: undefined,
        };
    }
    
    // Fallback to returning only text if audioMedia is not generated
    return {
      ...textOutput,
      answerAudio: undefined,
    };
  }
);
