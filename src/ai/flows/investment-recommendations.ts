'use server';

/**
 * @fileOverview AI-powered investment and savings recommendation agent for students.
 *
 * - getInvestmentRecommendations - A function that provides investment recommendations and savings advice based on student's financial profile.
 * - InvestmentRecommendationsInput - The input type for the getInvestmentRecommendations function.
 * - InvestmentRecommendationsOutput - The return type for the getInvestmentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransactionSchema = z.object({
  name: z.string(),
  category: z.string(),
  amount: z.number(),
});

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
  transactions: z.array(TransactionSchema).optional().describe("A list of the student's recent transactions to analyze for savings advice."),
});
export type InvestmentRecommendationsInput = z.infer<
  typeof InvestmentRecommendationsInputSchema
>;

const InvestmentRecommendationsOutputSchema = z.object({
  recommendedCompanies: z
    .array(z.string())
    .describe('A list of 2-3 recommended Indian companies for micro-investing.'),
  recommendedMutualFunds: z
    .array(z.string())
    .describe('A list of 2-3 recommended Indian mutual funds for small SIPs.'),
  recommendationRationale: z
    .string()
    .describe(
      'Explanation of why these companies and mutual funds are recommended based on risk level and preferences.'
    ),
  savingsAdvice: z
    .string()
    .describe(
      'Personalized advice on how the student can save more money based on their spending habits.'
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
  prompt: `You are an expert financial advisor and savings coach for Indian students who use online brokerage apps like Groww, Upstox, and Angel One. Your recommendations must be suitable for micro-investing and small SIPs available on these platforms.

Analyze the student's financial profile:
- Monthly Pocket Money: ₹{{{monthlyPocketMoney}}}
- Amount Already Invested This Month: ₹{{{amountInvestedThisMonth}}}
- Risk Appetite: {{{riskAppetite}}}
{{#if investmentPreferences}}- Stated Investment Preferences: {{{investmentPreferences}}}{{/if}}

Based on this, you must provide:
1.  A list of 2-3 recommended Indian companies for micro-investing (stocks).
2.  A list of 2-3 recommended Indian mutual funds suitable for small Systematic Investment Plans (SIPs).
3.  A brief, clear rationale explaining why these recommendations fit the student's profile, risk appetite, and are suitable for platforms like Groww, Upstox, or Angel One.

Additionally, analyze the student's recent transactions and provide personalized 'savingsAdvice'.
- Transactions: {{jsonStringify transactions}}
Based on this spending data, identify the top 1-2 categories where they spend the most and offer actionable advice on how they could cut back. For example, if they spend a lot on 'Food', suggest cooking more often or finding cheaper lunch spots. The advice should be encouraging and not judgmental.

Focus on options that are popular, well-known, and accessible for students with limited capital. Ensure the company and fund names are accurate and commonly available on the specified platforms.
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
    if (!output) {
      throw new Error("The AI model failed to return recommendations. Please try again.");
    }
    return output;
  }
);
