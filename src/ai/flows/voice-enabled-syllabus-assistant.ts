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
  const course = courses.find(c => c.courseName === input.courseName);
  const courseData = course ? JSON.stringify(course, null, 2) : 'Course not found.';
  
  const flowInput = {
    ...input,
    courseSyllabus: courseData,
  };
  return voiceEnabledSyllabusAssistantFlow(flowInput);
}

const AssistantFlowInputSchema = VoiceEnabledSyllabusAssistantInputSchema.extend({
    courseSyllabus: z.string().describe('The JSON string of the complete syllabus for the selected course.'),
});

const prompt = ai.definePrompt({
  name: 'voiceEnabledSyllabusAssistantPrompt',
  input: {schema: AssistantFlowInputSchema},
  output: {schema: VoiceEnabledSyllabusAssistantOutputSchema},
  prompt: `You are a multilingual medical syllabus assistant. Your task is to answer questions about the syllabus of different medical courses in the user's selected language.

  You MUST use the provided syllabus data as your primary source of truth.

  Syllabus Data:
  \`\`\`json
  {{{courseSyllabus}}}
  \`\`\`

  Course Name: {{{courseName}}}
  Language: {{{language}}}
  Question: {{{query}}}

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
