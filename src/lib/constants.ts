export const ALLOCATION_PERCENTAGES = {
  EXPENSES: 0.7,
  INVESTMENTS: 0.3,
};

export const CATEGORY_LIMITS = {
  Food: 0.4,
  Clothes: 0.2,
  Entertainment: 0.2,
  Payments: 0.1,
  Other: 0.1,
};

export type TransactionCategory = "Food" | "Clothes" | "Entertainment" | "Payments" | "Other";

export interface Transaction {
  id: number | string;
  name: string;
  category: TransactionCategory;
  amount: number;
  date: string;
}

export interface Investment {
  id: string;
  name: string;
  value: number;
  gain: number;
  type: "stock" | "mf" | "crypto";
  date: string;
}
