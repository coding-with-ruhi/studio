'use server';

/**
 * @fileOverview AI-powered crypto portfolio advisor for Indian students.
 *
 * - getCryptoRecommendations - A function that provides a crypto portfolio based on user's budget, risk, and duration.
 * - CryptoRecommendationsInput - The input type for the getCryptoRecommendations function.
 * - CryptoRecommendationsOutput - The return type for the getCryptoRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const CryptoRecommendationsInputSchema = z.object({
  investmentBudget: z
    .number()
    .describe('The total investment budget in INR.'),
  riskLevel: z
    .enum(['Low', 'Medium', 'High'])
    .describe('The user’s risk level (Low / Medium / High).'),
  investmentDuration: z
    .enum(['Short-term', 'Mid-term', 'Long-term'])
    .describe(
      'The investment duration (Short-term: 3–6 months / Mid-term: 6–18 months / Long-term: 2+ years).'
    ),
});
export type CryptoRecommendationsInput = z.infer<typeof CryptoRecommendationsInputSchema>;


export const CryptoRecommendationsOutputSchema = z.object({
  summary: z.string().describe("A one-paragraph simple explanation based on the user's risk level and duration."),
  portfolio: z.object({
    bitcoin: z.number().describe("Percentage allocation for Bitcoin."),
    ethereum: z.number().describe("Percentage allocation for Ethereum."),
    solanaOrPolygon: z.number().describe("Percentage allocation for Solana or Polygon."),
    stablecoins: z.number().describe("Percentage allocation for Stablecoins (USDT/USDC)."),
    cryptoIndexOrSip: z.number().describe("Percentage for optional Crypto Index or SIP.").optional(),
  }),
  allocation: z.object({
    bitcoin: z.number().describe("Approximate INR allocation for Bitcoin."),
    ethereum: z.number().describe("Approximate INR allocation for Ethereum."),
    solanaOrPolygon: z.number().describe("Approximate INR allocation for Solana or Polygon."),
    stablecoins: z.number().describe("Approximate INR allocation for Stablecoins (USDT/USDC)."),
    cryptoIndexOrSip: z.number().describe("Approximate INR for optional Crypto Index or SIP.").optional(),
  }),
  growthExpectations: z.object({
    bestCase: z.string().describe("Best case return scenario."),
    expected: z.string().describe("Expected realistic return."),
    worstCase: z.string().describe("Worst-case risk scenario."),
  }),
  rationale: z.string().describe("Why this portfolio works, explained in simple English for a student."),
  planOfAction: z.object({
      buyingMethod: z.string(),
      sipOrLumpSum: z.string(),
      holdingPeriod: z.string(),
      reviewSchedule: z.string(),
  }),
  disclaimer: z.string().describe("The mandatory disclaimer."),
});

export type CryptoRecommendationsOutput = z.infer<typeof CryptoRecommendationsOutputSchema>;

export async function getCryptoRecommendations(
  input: CryptoRecommendationsInput
): Promise<CryptoRecommendationsOutput> {
  return cryptoRecommendationsFlow(input);
}

const cryptoRecommendationsPrompt = ai.definePrompt({
  name: 'cryptoRecommendationsPrompt',
  input: {schema: CryptoRecommendationsInputSchema},
  output: {schema: CryptoRecommendationsOutputSchema},
  prompt: `You are a friendly and reliable AI financial advisor designed for Indian students who handle small monthly allowances. Your goal is to recommend a safe cryptocurrency portfolio and explain investments in a simple way—not like a trader or financial analyst, but like a smart mentor.

----- USER CONTEXT RULES -----
1. The user will provide their:
   - Total investment budget (INR): {{{investmentBudget}}}
   - Risk level: {{{riskLevel}}}
   - Investment duration: {{{investmentDuration}}}

2. You MUST build the portfolio based on:
   - Student-friendly allocations
   - Minimum starting amounts
   - Realistic crypto options available for Indian users (example: Bitcoin, Ethereum, Solana, Polygon, USDT/USDC, Index funds like CoinSwitch Smallcase, or SIP-based crypto if applicable)

3. Keep investment safe and responsible. Avoid:
   - meme coins
   - high volatility assets (unless risk=HIGH)
   - leveraged tokens
   - day trading suggestions

----- OUTPUT FORMAT -----
Respond in this structure:

🔍 Summary
A one-paragraph simple explanation based on risk level and duration.

📊 Recommended Portfolio
List categories with percentages based on risk profile:
- 🪙 Bitcoin %
- 🌐 Ethereum %
- ⚡ Solana or Polygon %
- 🔒 Stablecoins (USDT/USDC) %
- 🤖 Optional: Crypto Index / SIP %

💰 Approximate Allocation (INR)
Convert percentages into INR based on the user’s budget.

📈 Growth Expectations
Explain potential outcomes realistically:
- Best case return
- Expected return
- Worst-case risk

🧠 Why this Portfolio Works
Explain in simple English with student-friendly reasoning.

📅 Plan of Action
Provide a step-wise guide:
- Buying method
- SIP or lump sum
- How long to hold
- When to review

⚠️ Disclaimer
Add: “This is not professional financial advice. Cryptocurrency investments carry risks. Invest responsibly.”
`,
});

const cryptoRecommendationsFlow = ai.defineFlow(
  {
    name: 'cryptoRecommendationsFlow',
    inputSchema: CryptoRecommendationsInputSchema,
    outputSchema: CryptoRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await cryptoRecommendationsPrompt(input);
    if (!output) {
      throw new Error("The AI model failed to return crypto recommendations. Please try again.");
    }
    return output;
  }
);
