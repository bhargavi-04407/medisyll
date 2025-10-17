'use server';

/**
 * @fileOverview Provides a medical avatar Q&A flow.
 *
 * - medicalAvatarQA - A function that provides answers to medical questions using a medical avatar.
 * - MedicalAvatarQAInput - The input type for the medicalAvatarQA function.
 * - MedicalAvatarQAOutput - The return type for the medicalAvatarQA function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicalAvatarQAInputSchema = z.object({
  question: z.string().describe('The medical question to be answered.'),
});
export type MedicalAvatarQAInput = z.infer<typeof MedicalAvatarQAInputSchema>;

const MedicalAvatarQAOutputSchema = z.object({
  answer: z.string().describe('The answer from the medical avatar.'),
  accuracy: z.number().describe('The percentage of syllabus match for the answer.'),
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

const medicalAvatarQAFlow = ai.defineFlow(
  {
    name: 'medicalAvatarQAFlow',
    inputSchema: MedicalAvatarQAInputSchema,
    outputSchema: MedicalAvatarQAOutputSchema,
  },
  async (input) => {
    const {output} = await medicalAvatarQAPrompt(input);
    if (!output) {
        throw new Error('Failed to generate a text response from the AI.');
    }
    return output;
  }
);
