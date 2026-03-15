import { usePersistentState } from "./usePersistentState";
import { Transaction, Investment } from "@/lib/constants";
import { calculateAllocations, calculateCategoryBudgets, getSpentByCategory, getTotalSpent } from "@/lib/finance";
import { useMemo } from "react";

export function useFinance() {
  const [monthlyPocketMoney, setMonthlyPocketMoney] = usePersistentState<number>("monthlyPocketMoney", 0);
  const [transactions, setTransactions] = usePersistentState<Transaction[]>("transactions", []);
  const [portfolio, setPortfolio] = usePersistentState<Investment[]>("portfolio", []);

  const data = useMemo(() => {
    const { expenseAllocation, investmentAllocation } = calculateAllocations(monthlyPocketMoney);
    const categoryBudgets = calculateCategoryBudgets(expenseAllocation);
    const spentByCategory = getSpentByCategory(transactions);
    const totalSpent = getTotalSpent(transactions);
    const remainingBudget = expenseAllocation - totalSpent;

    const portfolioValue = portfolio.reduce((acc, i) => acc + i.value, 0);
    const portfolioGain = portfolio.reduce((acc, i) => acc + i.gain, 0);
    const portfolioGainPercent = portfolioValue > 0 ? (portfolioGain / (portfolioValue - portfolioGain)) * 100 : 0;

    return {
      monthlyPocketMoney,
      transactions,
      portfolio,
      expenseAllocation,
      investmentAllocation,
      categoryBudgets,
      spentByCategory,
      totalSpent,
      remainingBudget,
      portfolioValue,
      portfolioGain,
      portfolioGainPercent,
    };
  }, [monthlyPocketMoney, transactions, portfolio]);

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    };
    setTransactions([newTransaction, ...transactions]);
    return newTransaction;
  };

  const addInvestment = (investment: Omit<Investment, "id" | "date">) => {
    const newInvestment: Investment = {
      ...investment,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    };
    setPortfolio([newInvestment, ...portfolio]);
    return newInvestment;
  };

  return {
    ...data,
    setMonthlyPocketMoney,
    addTransaction,
    addInvestment,
  };
}
