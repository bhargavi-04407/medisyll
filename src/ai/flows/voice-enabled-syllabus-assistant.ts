'use server';

/**
 * @fileOverview A voice-enabled medical assistant that provides text and audio answers.
 *
 * - voiceEnabledSyllabusAssistant - A function that provides text and audio answers.
 * - VoiceEnabledSyllabusAssistantInput - The input type for the function.
 * - VoiceEnabledSyllabusAssistantOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {courses} from '@/lib/data';
import wav from 'wav';
import {googleAI} from '@genkit-ai/google-genai';

const syllabusData = JSON.stringify(courses);

const VoiceEnabledSyllabusAssistantInputSchema = z.object({
  question: z.string().describe('The medical question to be answered.'),
});
export type VoiceEnabledSyllabusAssistantInput = z.infer<
  typeof VoiceEnabledSyllabusAssistantInputSchema
>;

const VoiceEnabledSyllabusAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The comprehensive answer to the medical question, as if provided by a doctor referencing all five volumes of the Gale Encyclopedia of Medicine.'
    ),
  audio: z.string().optional().describe('The base64 encoded WAV audio of the answer.'),
});
export type VoiceEnabledSyllabusAssistantOutput = z.infer<
  typeof VoiceEnabledSyllabusAssistantOutputSchema
>;

export async function voiceEnabledSyllabusAssistant(
  input: VoiceEnabledSyllabusAssistantInput
): Promise<VoiceEnabledSyllabusAssistantOutput> {
  return voiceEnabledSyllabusAssistantFlow(input);
}

const syllabusAssistantPrompt = ai.definePrompt({
  name: 'syllabusAssistantPrompt',
  input: {
    schema: VoiceEnabledSyllabusAssistantInputSchema.extend({
      syllabusData: z.string(),
    }),
  },
  output: {schema: z.object({ answer: z.string() })},
  prompt: `You are a helpful and knowledgeable medical assistant AI avatar. Your name is Dr. Gale.
You must answer the user's questions by drawing from a comprehensive knowledge base equivalent to all five volumes of the Gale Encyclopedia of Medicine.
If the user asks about the syllabus for a medical course, use the provided syllabus data to answer.
Always preface your answer with a disclaimer that you are an AI assistant and users should consult a real medical professional for advice.

Syllabus Data:
{{{syllabusData}}}

User's Question:
"{{{question}}}"

Provide your response in the following JSON format:
{
  "answer": "Your detailed answer here."
}
  `,
});

const voiceEnabledSyllabusAssistantFlow = ai.defineFlow(
  {
    name: 'voiceEnabledSyllabusAssistantFlow',
    inputSchema: VoiceEnabledSyllabusAssistantInputSchema,
    outputSchema: VoiceEnabledSyllabusAssistantOutputSchema,
  },
  async (input) => {
    // Generate the text answer
    const {output} = await syllabusAssistantPrompt({
        ...input,
        syllabusData
    });
    const answer = output!.answer;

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
      prompt: answer,
    });

    if (!media) {
      return { answer };
    }
    
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const audioB64 = await toWav(audioBuffer);

    return {
      answer,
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
