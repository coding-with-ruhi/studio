'use server';

/**
 * @fileOverview AI-powered investment and savings recommendation agent for students.
 *
 * - getInvestmentRecommendations - A function that provides investment recommendations based on a student's financial profile.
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

const RecommendationSchema = z.object({
  name: z.string().describe('The name of the company or mutual fund.'),
  rationale: z.string().describe('A brief, one-sentence explanation of why this is a good choice for a student investor.'),
});


const InvestmentRecommendationsOutputSchema = z.object({
  recommendedCompanies: z
    .array(RecommendationSchema)
    .describe('A list of 2-3 recommended Indian companies for micro-investing, each with a rationale.'),
  recommendedMutualFunds: z
    .array(RecommendationSchema)
    .describe('A list of 2-3 recommended Indian mutual funds for small SIPs, each with a rationale.'),
  overallRationale: z
    .string()
    .describe(
      'A concluding summary explaining how the overall recommendations fit the student\'s profile and risk appetite.'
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
  prompt: `You are an expert financial advisor for Indian students who use online brokerage apps like Groww, Upstox, and Angel One. Your recommendations must be suitable for micro-investing and small SIPs available on these platforms.

Analyze the student's financial profile:
- Monthly Pocket Money: ₹{{{monthlyPocketMoney}}}
- Amount Already Invested This Month: ₹{{{amountInvestedThisMonth}}}
- Risk Appetite: {{{riskAppetite}}}
{{#if investmentPreferences}}- Stated Investment Preferences: {{{investmentPreferences}}}{{/if}}

Based on this, you must provide:
1.  A list of 2-3 recommended Indian companies (stocks). For each, provide a 'name' and a brief, one-sentence 'rationale' explaining why it's a suitable choice for a student investor (e.g., stable, well-known, high-growth potential).
2.  A list of 2-3 recommended Indian mutual funds for small SIPs. For each, provide a 'name' and a brief 'rationale'.
3.  An 'overallRationale' summarizing why this portfolio mix is appropriate for the student's profile and risk level.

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
