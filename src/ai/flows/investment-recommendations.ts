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
  prompt: `You are an expert financial advisor for Indian students who use online brokerage apps like Groww, Upstox, and Angel One. Your recommendations should be suitable for micro-investing and small SIPs available on these platforms.

Analyze the student's financial profile:
- Monthly Pocket Money: ₹{{{monthlyPocketMoney}}}
- Amount Already Invested This Month: ₹{{{amountInvestedThisMonth}}}
- Risk Appetite: {{{riskAppetite}}}
{{#if investmentPreferences}}
- Stated Investment Preferences: {{{investmentPreferences}}}
{{else}}
- Stated Investment Preferences: None given.
{{/if}}

Based on this, provide:
1.  A list of 2-3 recommended Indian companies for micro-investing (fractional shares).
2.  A list of 2-3 recommended Indian mutual funds suitable for small Systematic Investment Plans (SIPs).
3.  A brief, clear rationale explaining why these recommendations fit the student's profile and are suitable for platforms like Groww, Upstox, or Angel One.

Focus on options that are popular and accessible for students with limited capital. Ensure the company and fund names are accurate and commonly available on the specified platforms.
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
