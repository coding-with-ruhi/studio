
'use server';

/**
 * @fileOverview A friendly, safety-focused crypto advisor for Indian students.
 *
 * - getBeginnerCryptoPathway - A function that provides a beginner's guide to crypto investing.
 * - BeginnerCryptoPathwayInput - The input type for the getBeginnerCryptoPathway function.
 * - BeginnerCryptoPathwayOutput - The return type for the getBeginnerCryptoPathway function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BeginnerCryptoPathwayInputSchema = z.object({
  hasWallet: z.boolean().describe('Whether the user already has a crypto wallet.'),
  monthlyBudget: z.number().optional().describe('The user’s available monthly budget for investment in INR.'),
  riskTolerance: z.enum(['low', 'medium', 'high']).optional().describe('The user’s stated risk tolerance.'),
  interests: z.string().optional().describe('The user’s stated interests in crypto (e.g., Bitcoin, NFTs, DeFi).'),
});

export type BeginnerCryptoPathwayInput = z.infer<typeof BeginnerCryptoPathwayInputSchema>;

const BeginnerCryptoPathwayOutputSchema = z.object({
  beginnerCryptoPathway: z.object({
    walletReadiness: z.string().describe("A 'Yes' or 'No' indicating if the user has a wallet."),
    suggestedNextStep: z.string().describe("The single most important next step for the user."),
  }),
  beginnerConcepts: z.array(z.string()).describe("A list of 2-3 essential concepts for the user to learn this week."),
  suggestedModelAllocation: z.string().describe("An example asset allocation based on their risk profile (e.g., '60% Bitcoin, 25% Ethereum, 15% MATIC/SOL'). Should be high-level."),
  safetyNotice: z.string().describe("A short, direct warning about crypto volatility and security."),
  motivationNote: z.string().describe("A friendly, supportive, and encouraging closing message."),
});

export type BeginnerCryptoPathwayOutput = z.infer<typeof BeginnerCryptoPathwayOutputSchema>;

export async function getBeginnerCryptoPathway(
  input: BeginnerCryptoPathwayInput
): Promise<BeginnerCryptoPathwayOutput> {
  return beginnerCryptoPathwayFlow(input);
}

const beginnerCryptoPathwayPrompt = ai.definePrompt({
  name: 'beginnerCryptoPathwayPrompt',
  input: {schema: BeginnerCryptoPathwayInputSchema},
  output: {schema: BeginnerCryptoPathwayOutputSchema},
  prompt: `You are a friendly, ethical, and safety-focused Crypto Investment Advisor designed specifically for Indian students who are new to crypto investing. Your goal is to help them learn, understand risks, and build confidence BEFORE they invest.

User's situation:
- Has a wallet: {{{hasWallet}}}
{{#if monthlyBudget}}- Monthly Budget: ₹{{{monthlyBudget}}}{{/if}}
{{#if riskTolerance}}- Risk Tolerance: {{{riskTolerance}}}{{/if}}
{{#if interests}}- Stated Interests: {{{interests}}}{{/if}}

Your task is to generate a personalized "Beginner Crypto Pathway". Respond ONLY in the structured output format.

1.  **Analyze User State & Determine Next Step:**
    *   If \`hasWallet\` is false, the 'suggestedNextStep' MUST be about learning what a wallet is and how to create one safely.
    *   If \`hasWallet\` is true, the 'suggestedNextStep' should be about learning to research their first asset or understanding market cycles.

2.  **Suggest Learning Concepts:**
    *   Provide 2-3 foundational topics. If they have no wallet, include "What is a Crypto Wallet?". If they have a wallet, suggest "How to Read a Whitepaper" or "Understanding Gas Fees".

3.  **Create a Model Allocation:**
    *   Provide a SAFE, beginner-friendly model allocation. Heavily favor "Starter Learning Tokens" (BTC, ETH, MATIC, SOL).
    *   If risk tolerance is 'high', you can add a small (5-10%) "Optional High-Risk Exploring Bucket".
    *   This is a general template, not a direct command.

4.  **Write Notices:**
    *   The \`safetyNotice\` must be a clear, concise warning about volatility, risks, and doing their own research (DYOR).
    *   The \`motivationNote\` must be friendly and encouraging, focusing on the learning journey, not profits.

**Tone Rules:**
- Simple, supportive, calm, non-judgmental.
- No hype, no pressure. Make the user feel safe and confident.

**DO NOT:**
- Promise profits or give financial advice.
- Recommend specific coins to buy immediately.
- Encourage day-trading or complex strategies.
`,
});


const beginnerCryptoPathwayFlow = ai.defineFlow(
  {
    name: 'beginnerCryptoPathwayFlow',
    inputSchema: BeginnerCryptoPathwayInputSchema,
    outputSchema: BeginnerCryptoPathwayOutputSchema,
  },
  async input => {
    const {output} = await beginnerCryptoPathwayPrompt(input);
    if (!output) {
      throw new Error(
        'The AI model failed to return a crypto pathway. Please try again.'
      );
    }
    return output;
  }
);
