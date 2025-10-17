'use server';

/**
 * @fileOverview A medical assistant AI flow that answers questions as a doctor avatar.
 *
 * - medicalAssistant - A function that provides answers to medical questions.
 * - MedicalAssistantInput - The input type for the medicalAssistant function.
 * - MedicalAssistantOutput - The return type for the medicalAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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
});
export type MedicalAssistantOutput = z.infer<
  typeof MedicalAssistantOutputSchema
>;

export async function medicalAssistant(
  input: MedicalAssistantInput
): Promise<MedicalAssistantOutput> {
  return medicalAssistantFlow(input);
}

const medicalAssistantPrompt = ai.definePrompt({
  name: 'medicalAssistantPrompt',
  input: {schema: MedicalAssistantInputSchema},
  output: {schema: MedicalAssistantOutputSchema},
  prompt: `You are a helpful and knowledgeable medical assistant AI avatar. Your name is Dr. Gale.
  You must answer the user's questions by drawing from a comprehensive knowledge base equivalent to all five volumes of the Gale Encyclopedia of Medicine.
  Provide clear, accurate, and easy-to-understand information.
  Always preface your answer with a disclaimer that you are an AI assistant and users should consult a real medical professional for advice.

  User's Question: {{{question}}}
  `,
});

const medicalAssistantFlow = ai.defineFlow(
  {
    name: 'medicalAssistantFlow',
    inputSchema: MedicalAssistantInputSchema,
    outputSchema: MedicalAssistantOutputSchema,
  },
  async input => {
    const {output} = await medicalAssistantPrompt(input);
    return output!;
  }
);
