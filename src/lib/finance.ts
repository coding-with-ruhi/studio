import { ALLOCATION_PERCENTAGES, CATEGORY_LIMITS, Transaction, TransactionCategory } from "./constants";

export function calculateAllocations(totalPocketMoney: number) {
  return {
    expenseAllocation: totalPocketMoney * ALLOCATION_PERCENTAGES.EXPENSES,
    investmentAllocation: totalPocketMoney * ALLOCATION_PERCENTAGES.INVESTMENTS,
  };
}

export function calculateCategoryBudgets(expenseAllocation: number) {
  return {
    Food: expenseAllocation * CATEGORY_LIMITS.Food,
    Clothes: expenseAllocation * CATEGORY_LIMITS.Clothes,
    Entertainment: expenseAllocation * CATEGORY_LIMITS.Entertainment,
    Payments: expenseAllocation * CATEGORY_LIMITS.Payments,
    Other: expenseAllocation * CATEGORY_LIMITS.Other,
  };
}

export function getSpentByCategory(transactions: Transaction[]) {
  const spent: Record<TransactionCategory, number> = {
    Food: 0,
    Clothes: 0,
    Entertainment: 0,
    Payments: 0,
    Other: 0,
  };

  transactions.forEach((t) => {
    if (spent[t.category] !== undefined) {
      spent[t.category] += t.amount;
    } else {
      spent.Other += t.amount;
    }
  });

  return spent;
}

export function getTotalSpent(transactions: Transaction[]) {
  return transactions.reduce((acc, t) => acc + t.amount, 0);
}
