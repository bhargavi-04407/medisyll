'use server';

/**
 * @fileOverview A voice-enabled medical assistant AI flow that answers questions as a doctor avatar.
 *
 * - medicalAssistant - A function that provides text and audio answers to medical questions.
 * - MedicalAssistantInput - The input type for the medicalAssistant function.
 * - MedicalAssistantOutput - The return type for the medicalAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import {googleAI} from '@genkit-ai/google-genai';

const MedicalAssistantInputSchema = z.object({
  question: z.string().describe('The medical question to be answered.'),
});
export type MedicalAssistantInput = z.infer<
  typeof MedicalAssistantInputSchema
>;

const MedicalAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The comprehensive answer to the medical question, as if provided by a doctor referencing all five volumes of the Gale Encyclopedia of Medicine.'
    ),
  audio: z.string().optional().describe('The base64 encoded WAV audio of the answer.'),
});
export type MedicalAssistantOutput = z.infer<
  typeof MedicalAssistantOutputSchema
>;

export async function medicalAssistant(
  input: MedicalAssistantInput
): Promise<MedicalAssistantOutput> {
  return medicalAssistantFlow(input);
}

const DISCLAIMER = "Disclaimer: I am an AI assistant and not a real medical professional. Please consult a qualified healthcare provider for any medical advice.\n\n";

const medicalAssistantPrompt = ai.definePrompt({
  name: 'medicalAssistantPrompt',
  input: {
    schema: MedicalAssistantInputSchema,
  },
  prompt: `You are a helpful and knowledgeable medical assistant AI avatar. Your name is Dr. Gale.
You must answer the user's questions by drawing from a comprehensive knowledge base equivalent to all five volumes of the Gale Encyclopedia of Medicine.
Provide clear, accurate, and easy-to-understand information.

User's Question:
"{{{question}}}"

Answer:
  `,
});

const medicalAssistantFlow = ai.defineFlow(
  {
    name: 'medicalAssistantFlow',
    inputSchema: MedicalAssistantInputSchema,
    outputSchema: MedicalAssistantOutputSchema,
  },
  async (input) => {
    // Generate the text answer by correctly calling the prompt object
    const response = await ai.generate({
      model: googleAI.model('gemini-1.5-flash-latest'),
      prompt: medicalAssistantPrompt.prompt,
      input: input,
    });
    
    const rawAnswer = response.text;
    const finalAnswer = DISCLAIMER + rawAnswer;

    // Generate the audio answer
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
      prompt: finalAnswer,
    });

    if (!media) {
      return { answer: finalAnswer };
    }
    
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const audioB64 = await toWav(audioBuffer);

    return {
      answer: finalAnswer,
      audio: 'data:audio/wav;base64,' + audioB64,
    };
  }
);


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
