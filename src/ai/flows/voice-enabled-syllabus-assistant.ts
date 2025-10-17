'use server';

/**
 * @fileOverview A voice-enabled, multilingual syllabus assistant.
 *
 * - syllabusAssistant - A function that provides answers to syllabus questions.
 * - SyllabusAssistantInput - The input type for the syllabusAssistant function.
 * - SyllabusAssistantOutput - The return type for the syllabusAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {courses} from '@/lib/data';
import wav from 'wav';
import {googleAI} from '@genkit-ai/google-genai';

const syllabusData = JSON.stringify(courses);

const SyllabusAssistantInputSchema = z.object({
  question: z.string().describe('The user\'s question about the syllabus.'),
  language: z.string().describe('The language for the answer (e.g., "English", "Hindi", "Kannada", "Marathi").'),
});
export type SyllabusAssistantInput = z.infer<typeof SyllabusAssistantInputSchema>;

const SyllabusAssistantOutputSchema = z.object({
  answer: z.string().describe('The textual answer to the question.'),
  audio: z.string().describe("The base64 encoded WAV audio of the answer, as a data URI."),
});
export type SyllabusAssistantOutput = z.infer<typeof SyllabusAssistantOutputSchema>;


export async function syllabusAssistant(input: SyllabusAssistantInput): Promise<SyllabusAssistantOutput> {
  return syllabusAssistantFlow(input);
}


const syllabusAssistantPrompt = ai.definePrompt({
  name: 'syllabusAssistantPrompt',
  input: {schema: z.object({
    question: z.string(),
    language: z.string(),
    syllabusData: z.string(),
  })},
  output: {schema: z.object({answer: z.string()})},
  prompt: `You are an expert medical syllabus assistant. Your knowledge base is the following JSON data, which contains information about various medical courses:
  
  {{{syllabusData}}}

  You must answer questions based *only* on this data. Do not use any external knowledge.
  The user is asking the following question: "{{{question}}}"
  
  Please provide a concise and accurate answer in the following language: {{{language}}}.
  If the information is not available in the provided data, please state that you cannot find the answer in the syllabus.
  `,
});

const syllabusAssistantFlow = ai.defineFlow(
  {
    name: 'syllabusAssistantFlow',
    inputSchema: SyllabusAssistantInputSchema,
    outputSchema: SyllabusAssistantOutputSchema,
  },
  async (input) => {
    // Generate the text answer
    const {output} = await syllabusAssistantPrompt({
        ...input,
        syllabusData
    });
    
    const answer = output!.answer;

    // Generate the audio response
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
      throw new Error('Audio generation failed.');
    }
    
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const audioWav = await toWav(audioBuffer);

    return {
      answer,
      audio: 'data:audio/wav;base64,' + audioWav,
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
