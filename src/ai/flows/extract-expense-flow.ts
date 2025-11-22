'use server';

/**
 * @fileOverview AI-powered expense extraction from receipt images.
 *
 * - extractExpenseFromImage - A function that analyzes an image of a receipt and extracts expense details.
 * - ExtractExpenseInput - The input type for the extractExpenseFromImage function.
 * - ExtractExpenseOutput - The return type for the extractExpenseFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractExpenseInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a receipt or invoice, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractExpenseInput = z.infer<typeof ExtractExpenseInputSchema>;

const ExtractExpenseOutputSchema = z.object({
  name: z.string().describe("The name of the expense (e.g., 'Coffee', 'Lunch', 'T-Shirt'). If it's a store, use the store name. If it's a person, use the person's name."),
  amount: z.number().describe('The total amount of the expense.'),
  category: z
    .enum(['Food', 'Clothes', 'Entertainment', 'Payments'])
    .describe('The most likely category for this expense.'),
});
export type ExtractExpenseOutput = z.infer<typeof ExtractExpenseOutputSchema>;

export async function extractExpenseFromImage(
  input: ExtractExpenseInput
): Promise<ExtractExpenseOutput> {
  return extractExpenseFlow(input);
}

const extractExpensePrompt = ai.definePrompt({
  name: 'extractExpensePrompt',
  input: {schema: ExtractExpenseInputSchema},
  output: {schema: ExtractExpenseOutputSchema},
  prompt: `You are an expert expense tracker. Analyze the following receipt image and extract the key details.

Your task is to identify the most likely item purchased, the store name, or the person's name to use as the expense 'name'. Then, find the final total amount for the 'amount'. Finally, categorize the expense into one of the following categories: 'Food', 'Clothes', 'Entertainment', or 'Payments'.

If it's a grocery store or restaurant, categorize it as 'Food'. 
If it's a clothing store, categorize it as 'Clothes'. 
If it's for movies, concerts, or similar activities, categorize it as 'Entertainment'.
If it's a UPI transfer or payment to a person's name, categorize it as 'Payments'.

Receipt Image: {{media url=imageDataUri}}`,
});

const extractExpenseFlow = ai.defineFlow(
  {
    name: 'extractExpenseFlow',
    inputSchema: ExtractExpenseInputSchema,
    outputSchema: ExtractExpenseOutputSchema,
  },
  async input => {
    const {output} = await extractExpensePrompt(input);
    if (!output) {
      throw new Error('The AI model failed to extract expense details. Please try again.');
    }
    return output;
  }
);
