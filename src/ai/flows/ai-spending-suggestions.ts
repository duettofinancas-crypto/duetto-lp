'use server';

/**
 * @fileOverview An AI agent that provides spending and saving suggestions for couples using Duetto Finance.
 *
 * - getSpendingSuggestions - A function that retrieves spending and saving suggestions.
 * - SpendingSuggestionsInput - The input type for the getSpendingSuggestions function.
 * - SpendingSuggestionsOutput - The return type for the getSpendingSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingSuggestionsInputSchema = z.object({
  income: z.number().describe('The couple\'s total monthly income.'),
  needsSpending: z.number().describe('The amount spent on needs (50% pot).'),
  wantsSpending: z.number().describe('The amount spent on wants (30% pot).'),
  futureSpending: z.number().describe('The amount spent on future/savings (20% pot).'),
  financialGoals: z.string().describe('The couple\'s financial goals.'),
});
export type SpendingSuggestionsInput = z.infer<typeof SpendingSuggestionsInputSchema>;

const SpendingSuggestionsOutputSchema = z.object({
  suggestions: z.string().describe('AI-driven suggestions to optimize spending and saving habits.'),
});
export type SpendingSuggestionsOutput = z.infer<typeof SpendingSuggestionsOutputSchema>;

export async function getSpendingSuggestions(input: SpendingSuggestionsInput): Promise<SpendingSuggestionsOutput> {
  return spendingSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingSuggestionsPrompt',
  input: {schema: SpendingSuggestionsInputSchema},
  output: {schema: SpendingSuggestionsOutputSchema},
  prompt: `You are a financial advisor specializing in helping couples optimize their spending and saving habits using the 50/30/20 rule.

  Based on the couple's income, spending in each category (Needs, Wants, Future), and their financial goals, provide tailored suggestions.

  Income: {{{income}}}
  Needs Spending: {{{needsSpending}}}
  Wants Spending: {{{wantsSpending}}}
  Future Spending: {{{futureSpending}}}
  Financial Goals: {{{financialGoals}}}

  Provide specific, actionable suggestions to help them improve their financial health. Focus on areas where they can reduce spending or increase savings to achieve their goals. Return response in the "suggestions" field.
`,
});

const spendingSuggestionsFlow = ai.defineFlow(
  {
    name: 'spendingSuggestionsFlow',
    inputSchema: SpendingSuggestionsInputSchema,
    outputSchema: SpendingSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
