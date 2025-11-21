'use server';

/**
 * @fileOverview AI-powered investment recommendation agent for students.
 *
 * - getInvestmentRecommendations - A function that provides investment recommendations based on student's financial profile.
 * - InvestmentRecommendationsInput - The input type for the getInvestmentRecommendations function.
 * - InvestmentRecommendationsOutput - The return type for the getInvestmentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvestmentRecommendationsInputSchema = z.object({
  monthlyPocketMoney: z
    .number()
    .describe('The total monthly pocket money available to the student.'),
  amountInvestedThisMonth: z
    .number()
    .describe('The amount the student has already invested this month.'),
  riskAppetite: z
    .enum(['low', 'medium', 'high'])
    .describe('The risk appetite of the student.'),
  investmentPreferences: z
    .string()
    .optional()
    .describe(
      'Any specific investment preferences of the student, e.g., specific sectors or types of companies.'
    ),
});
export type InvestmentRecommendationsInput = z.infer<
  typeof InvestmentRecommendationsInputSchema
>;

const InvestmentRecommendationsOutputSchema = z.object({
  recommendedCompanies: z
    .array(z.string())
    .describe('A list of recommended Indian companies for micro-investing.'),
  recommendedMutualFunds: z
    .array(z.string())
    .describe('A list of recommended Indian mutual funds for small SIPs.'),
  recommendationRationale: z
    .string()
    .describe(
      'Explanation of why these companies and mutual funds are recommended based on risk level and preferences.'
    ),
});
export type InvestmentRecommendationsOutput = z.infer<
  typeof InvestmentRecommendationsOutputSchema
>;

export async function getInvestmentRecommendations(
  input: InvestmentRecommendationsInput
): Promise<InvestmentRecommendationsOutput> {
  return investmentRecommendationsFlow(input);
}

const investmentRecommendationsPrompt = ai.definePrompt({
  name: 'investmentRecommendationsPrompt',
  input: {schema: InvestmentRecommendationsInputSchema},
  output: {schema: InvestmentRecommendationsOutputSchema},
  prompt: `You are an expert financial advisor for Indian students. Given their monthly pocket money, risk appetite, existing investments, and preferences, recommend suitable Indian companies for micro-investing and Indian mutual funds for small SIPs.

Monthly Pocket Money: {{{monthlyPocketMoney}}}
Amount Invested This Month: {{{amountInvestedThisMonth}}}
Risk Appetite: {{{riskAppetite}}}
{{#if investmentPreferences}}
Investment Preferences: {{{investmentPreferences}}}
{{/if}}

Provide a brief rationale for your recommendations.
`,
});

const investmentRecommendationsFlow = ai.defineFlow(
  {
    name: 'investmentRecommendationsFlow',
    inputSchema: InvestmentRecommendationsInputSchema,
    outputSchema: InvestmentRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await investmentRecommendationsPrompt(input);
    return output!;
  }
);
