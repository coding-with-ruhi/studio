'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/investment-recommendations.ts';
import '@/ai/flows/extract-expense-flow.ts';
import '@/ai/flows/crypto-recommendations.ts';
