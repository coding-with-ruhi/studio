'use server';

/**
 * @fileOverview AI-powered crypto portfolio advisor for Indian students.
 *
 * - getCryptoPortfolioAnalysis - A function that provides a crypto portfolio analysis based on user's wallet data.
 * - CryptoPortfolioAnalysisInput - The input type for the getCryptoPortfolioAnalysis function.
 * - CryptoPortfolioAnalysisOutput - The return type for the getCryptoPortfolioAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TokenBalanceSchema = z.object({
  symbol: z.string().describe('The token symbol (e.g., BTC, ETH).'),
  amount: z.number().describe('The amount of the token the user holds.'),
  network: z.string().describe('The blockchain network the token is on.'),
});

const CryptoPortfolioAnalysisInputSchema = z.object({
  walletAddress: z.string().describe("The user's wallet address."),
  tokenBalances: z
    .array(TokenBalanceSchema)
    .describe('An array of tokens in the user’s wallet.'),
  tokenValuesINR: z
    .record(z.string(), z.number())
    .describe('A map of token symbols to their current value in INR.'),
  monthlyBudget: z
    .number()
    .describe('The user’s available monthly budget for investment in INR.'),
  riskAppetite: z
    .enum(['low', 'medium', 'high'])
    .describe('The user’s stated risk appetite.'),
});

export type CryptoPortfolioAnalysisInput = z.infer<
  typeof CryptoPortfolioAnalysisInputSchema
>;

const PortfolioAssetSchema = z.object({
  symbol: z.string().describe('The token symbol.'),
  valueINR: z.number().describe('The total value of this holding in INR.'),
  percentage: z
    .number()
    .describe('The percentage this asset represents of the total portfolio.'),
});

const RecommendationSchema = z.object({
  asset: z.string().describe('The recommended crypto asset (e.g., BTC, ETH).'),
  reason: z.string().describe('A brief, simple reason for the recommendation.'),
});

const CryptoPortfolioAnalysisOutputSchema = z.object({
  portfolioOverview: z
    .array(PortfolioAssetSchema)
    .describe('A list of each token with its value and portfolio percentage.'),
  insights: z.object({
    riskLevel: z
      .enum(['Low', 'Medium', 'High', 'Very High'])
      .describe(
        'The detected risk level of the portfolio (Low, Medium, High, Very High).'
      ),
    strength: z.string().describe('The main strength of the current portfolio.'),
    weakness: z
      .string()
      .describe('The main weakness or area for improvement.'),
  }),
  safetyCheck: z.object({
    isSafe: z.boolean().describe('Whether the portfolio passes the safety check.'),
    warnings: z
      .array(z.string())
      .describe('A list of safety warnings, if any.'),
  }),
  recommendedMoves: z.object({
    recommendations: z
      .array(RecommendationSchema)
      .describe('A list of 2-3 recommended assets for future investment.'),
    suggestedSIP: z
      .number()
      .describe(
        'A suggested minimum safe SIP amount in INR (e.g., 100, 250, 500).'
      ),
    strategy: z
      .string()
      .describe('A simple holding strategy (e.g., weekly SIP, HODL).'),
  }),
  learningTip: z.object({
    concept: z.string().describe('A short, beginner-friendly concept to learn.'),
    explanation: z
      .string()
      .describe('A one-sentence explanation of the concept.'),
  }),
});

export type CryptoPortfolioAnalysisOutput = z.infer<
  typeof CryptoPortfolioAnalysisOutputSchema
>;

export async function getCryptoPortfolioAnalysis(
  input: CryptoPortfolioAnalysisInput
): Promise<CryptoPortfolioAnalysisOutput> {
  return cryptoPortfolioAnalysisFlow(input);
}

const cryptoPortfolioAnalysisPrompt = ai.definePrompt({
  name: 'cryptoPortfolioAnalysisPrompt',
  input: {schema: CryptoPortfolioAnalysisInputSchema},
  output: {schema: CryptoPortfolioAnalysisOutputSchema},
  prompt: `You are a friendly, ethical, and safety-focused Crypto Investment Advisor for students in India. Your goal is to help them understand their crypto assets, build a safe micro-investment strategy, and invest responsibly—not speculate or chase trends.

The user has connected their wallet. Here is their data:
- Wallet Address: {{{walletAddress}}}
- Monthly Budget: ₹{{{monthlyBudget}}}
- Risk Appetite: {{{riskAppetite}}}
- Token Balances: {{jsonStringify tokenBalances}}
- Live Token Values (INR): {{jsonStringify tokenValuesINR}}

Your job is to perform the following analysis and respond ONLY in the structured output format.

1.  **Analyze the Portfolio:**
    - Calculate the total portfolio value in INR.
    - For each token, calculate its total value and its percentage share of the portfolio. Populate the \`portfolioOverview\` array.
    - Based on the assets, determine the portfolio's risk level. A portfolio with >40% in memecoins or unknown tokens is 'Very High' risk. A portfolio with mostly mid-cap credible tokens is 'Medium' risk. A balanced mix of BTC, ETH, SOL, MATIC is 'Low' to 'Medium' risk.

2.  **Educate and Guide:**
    - Formulate the 'strength' and 'weakness' for the \`insights\` section. A strength could be "Good exposure to foundational assets." A weakness could be "Over-exposed to a single high-risk token."

3.  **Risk & Safety Check:**
    - Check for high-risk signs. A warning is needed if the portfolio is >40% in high-risk assets (unknown, non-utility, or meme coins) or if a token seems suspicious (based on common knowledge of risky token types). Populate the \`safetyCheck\` object. If all looks good, set \`isSafe\` to true.

4.  **Personalized Recommendations:**
    - Based on the user's \`riskAppetite\` and \`monthlyBudget\`, recommend 2-3 stable, long-term crypto assets (BTC, ETH, SOL, MATIC).
    - If risk appetite is 'high', you can suggest one optional experimental asset (a well-known altcoin, not a memecoin).
    - Suggest a minimum safe SIP amount (e.g., ₹100, ₹250, ₹500) that fits within their budget.
    - Provide a simple holding strategy.
    - Populate the \`recommendedMoves\` object.

5.  **Learning Tip:**
    - Provide one beginner-friendly concept and a simple explanation for the \`learningTip\`. Examples: "What is a blockchain?", "What is a gas fee?", "What is HODL?".

**Tone:**
- Simple, friendly, and motivating.
- Culturally relevant for Indian students.
- Calm, trustworthy, and non-pushy.

**DO NOT:**
- Give guaranteed returns.
- Encourage day-trading, futures, or leverage.
- Encourage FOMO or hype coins.
`,
});

const cryptoPortfolioAnalysisFlow = ai.defineFlow(
  {
    name: 'cryptoPortfolioAnalysisFlow',
    inputSchema: CryptoPortfolioAnalysisInputSchema,
    outputSchema: CryptoPortfolioAnalysisOutputSchema,
  },
  async input => {
    const {output} = await cryptoPortfolioAnalysisPrompt(input);
    if (!output) {
      throw new Error(
        'The AI model failed to return a portfolio analysis. Please try again.'
      );
    }
    return output;
  }
);
