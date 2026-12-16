'use server';
/**
 * @fileOverview This file defines a Genkit flow for explaining Python code.
 *
 * - explainCode - A function that takes Python code and returns a simple explanation.
 * - ExplainCodeInput - The input type for the explainCode function.
 * - ExplainCodeOutput - The return type for the explainCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getCodeInputError, MAX_AI_CODE_LENGTH} from '@/lib/ai-input-validation.mjs';

const ExplainCodeInputSchema = z.object({
  code: z.string().min(1).max(MAX_AI_CODE_LENGTH).describe('The Python code to explain.'),
});
export type ExplainCodeInput = z.infer<typeof ExplainCodeInputSchema>;

const ExplainCodeOutputSchema = z.object({
  explanation: z.string().describe('A simple, step-by-step explanation of the code for a beginner.'),
});
export type ExplainCodeOutput = z.infer<typeof ExplainCodeOutputSchema>;

export async function explainCode(input: ExplainCodeInput): Promise<ExplainCodeOutput> {
  const inputError = getCodeInputError(input?.code);
  if (inputError) {
    throw new Error(inputError);
  }
  return explainCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodePrompt',
  input: {schema: ExplainCodeInputSchema},
  output: {schema: ExplainCodeOutputSchema},
  prompt: `You are an expert Python programming teacher. A beginner student has asked for help understanding a piece of code.

Explain the following Python code snippet step-by-step. Keep the language simple and clear. Focus on what each line does.

Code:
\`\`\`python
{{{code}}}
\`\`\`
`,
});

const explainCodeFlow = ai.defineFlow(
  {
    name: 'explainCodeFlow',
    inputSchema: ExplainCodeInputSchema,
    outputSchema: ExplainCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
