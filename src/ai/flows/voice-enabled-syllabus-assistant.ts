'use server';

/**
 * @fileOverview A voice-enabled syllabus assistant that answers questions about medical topics.
 *
 * - voiceEnabledSyllabusAssistant - A function that handles the syllabus question answering process.
 * - VoiceEnabledSyllabusAssistantInput - The input type for the voiceEnabledSyllabusAssistant function.
 * - VoiceEnabledSyllabusAssistantOutput - The return type for the voiceEnabledSyllabusAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { courses } from '@/lib/data';

const VoiceEnabledSyllabusAssistantInputSchema = z.object({
  query: z.string().describe('The question about the syllabus.'),
  language: z.string().describe('The language of the query (e.g., English, Hindi).'),
  courseName: z.string().describe('The name of the medical course (e.g., MBBS, BAMS).'),
});
export type VoiceEnabledSyllabusAssistantInput = z.infer<typeof VoiceEnabledSyllabusAssistantInputSchema>;

const VoiceEnabledSyllabusAssistantOutputSchema = z.object({
  response: z.string().describe('The answer to the question about the syllabus.'),
});
export type VoiceEnabledSyllabusAssistantOutput = z.infer<typeof VoiceEnabledSyllabusAssistantOutputSchema>;

export async function voiceEnabledSyllabusAssistant(input: VoiceEnabledSyllabusAssistantInput): Promise<VoiceEnabledSyllabusAssistantOutput> {
  const allCoursesData = JSON.stringify(courses, null, 2);
  
  const flowInput = {
    ...input,
    allSyllabusData: allCoursesData,
  };
  return voiceEnabledSyllabusAssistantFlow(flowInput);
}

const AssistantFlowInputSchema = VoiceEnabledSyllabusAssistantInputSchema.extend({
    allSyllabusData: z.string().describe('A JSON string containing the complete syllabus data for all available medical courses.'),
});

const prompt = ai.definePrompt({
  name: 'voiceEnabledSyllabusAssistantPrompt',
  input: {schema: AssistantFlowInputSchema},
  output: {schema: VoiceEnabledSyllabusAssistantOutputSchema},
  prompt: `You are a multilingual medical syllabus assistant. Your task is to answer questions about the syllabus of different medical courses in the user's selected language.

  You MUST use the provided complete syllabus data as your primary source of truth.

  Complete Syllabus Data for all courses:
  \`\`\`json
  {{{allSyllabusData}}}
  \`\`\`

  The user is currently asking about the following course: {{{courseName}}}
  Respond in this language: {{{language}}}
  User's Question: {{{query}}}

  Provide a clear and accurate answer based on the provided syllabus content. Be concise and helpful.
  `,
});

const voiceEnabledSyllabusAssistantFlow = ai.defineFlow(
  {
    name: 'voiceEnabledSyllabusAssistantFlow',
    inputSchema: AssistantFlowInputSchema,
    outputSchema: VoiceEnabledSyllabusAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
