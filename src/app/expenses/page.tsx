
"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Utensils, Shirt, Clapperboard, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { usePersistentState } from "@/hooks/usePersistentState";
import type { ExtractedExpense } from "@/components/expenses/ScanBill";
import { ScanBill } from "@/components/expenses/ScanBill";


// Define interfaces for our data structures
interface Transaction {
  id: number;
  name: string;
  category: "Food" | "Clothes" | "Entertainment" | "Payments";
  amount: number;
  date: string;
}

interface Category {
  name: "Food" | "Clothes" | "Entertainment" | "Payments";
  icon: React.ElementType;
  budget: number;
  spent: number;
}

export default function ExpensesPage() {
  const [monthlyPocketMoney] = usePersistentState('monthlyPocketMoney', 0);
  const [transactions, setTransactions] = usePersistentState<Transaction[]>('transactions', []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isScanned, setIsScanned] = useState(false);
  const { toast } = useToast();

  // Form state
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState<number | ''>('');
  const [expenseCategory, setExpenseCategory] = useState<"Food" | "Clothes" | "Entertainment" | "Payments" | "">("");


  const handleAddExpense = () => {
    if (!expenseName || !expenseAmount || !expenseCategory) {
      toast({
        title: "Missing Fields",
        description: "Please fill out all expense details.",
        variant: "destructive",
      });
      return;
    }
    
    const newTransaction: Transaction = {
      id: Date.now(),
      name: expenseName,
      amount: Number(expenseAmount),
      category: expenseCategory as "Food" | "Clothes" | "Entertainment" | "Payments",
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    };

    const updatedTransactions = [newTransaction, ...transactions];
    setTransactions(updatedTransactions);
    
    const totalExpenseBudget = monthlyPocketMoney * 0.7;
    const categoryBudgetMap = {
        "Food": totalExpenseBudget * 0.4,
        "Clothes": totalExpenseBudget * 0.2,
        "Entertainment": totalExpenseBudget * 0.2,
        "Payments": totalExpenseBudget * 0.1,
    };

    const newCategorySpend = updatedTransactions
        .filter(t => t.category === expenseCategory)
        .reduce((acc, t) => acc + t.amount, 0);
    
    const categoryBudget = categoryBudgetMap[expenseCategory as keyof typeof categoryBudgetMap];
    
    if (categoryBudget > 0 && newCategorySpend / categoryBudget > 0.9) {
        toast({
            title: `Budget Alert: ${expenseCategory}`,
            description: `You've used over 90% of your ${expenseCategory.toLowerCase()} budget for this month!`,
            variant: "destructive",
        });
    }

    resetForm();
    setIsDialogOpen(false);
    setIsScanned(false);
  };
  
  const resetForm = () => {
    setExpenseName("");
    setExpenseAmount('');
    setExpenseCategory("");
  }
  
  const handleScannedData = (data: ExtractedExpense) => {
    setExpenseName(data.name);
    setExpenseAmount(data.amount);
    setExpenseCategory(data.category);
    setIsScanned(true);
    setIsDialogOpen(true);
  };

  const totalExpenseBudget = monthlyPocketMoney * 0.7;

  const foodSpent = transactions.filter(t => t.category === "Food").reduce((acc, t) => acc + t.amount, 0);
  const clothesSpent = transactions.filter(t => t.category === "Clothes").reduce((acc, t) => acc + t.amount, 0);
  const entertainmentSpent = transactions.filter(t => t.category === "Entertainment").reduce((acc, t) => acc + t.amount, 0);
  const paymentsSpent = transactions.filter(t => t.category === "Payments").reduce((acc, t) => acc + t.amount, 0);
  
  const categories: Category[] = [
      { name: "Food", icon: Utensils, budget: totalExpenseBudget * 0.4, spent: foodSpent },
      { name: "Clothes", icon: Shirt, budget: totalExpenseBudget * 0.2, spent: clothesSpent },
      { name: "Entertainment", icon: Clapperboard, budget: totalExpenseBudget * 0.2, spent: entertainmentSpent },
      { name: "Payments", icon: Users, budget: totalExpenseBudget * 0.1, spent: paymentsSpent },
  ];

  const totalSpent = categories.reduce((acc, curr) => acc + curr.spent, 0);

  return (
    <AppLayout>
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold font-headline">Expense Tracker</h1>
        <div className="flex gap-2">
            <ScanBill onScan={handleScannedData}/>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (!open) {
                    resetForm();
                    setIsScanned(false);
                }
            }}>
              <DialogTrigger asChild>
                <Button>Add Expense</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{isScanned ? 'Review Scanned Expense' : 'Add a New Expense'}</DialogTitle>
                  <DialogDescription>
                    {isScanned ? 'The AI has filled in the details. Just review and save.' : 'Track your spending to stay on budget.'}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Expense Name</Label>
                    <Input id="name" placeholder="e.g., Coffee" value={expenseName} onChange={e => setExpenseName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (₹)</Label>
                    <Input id="amount" type="number" placeholder="e.g., 150" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value === '' ? '' : Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                     <Select value={expenseCategory} onValueChange={(value) => setExpenseCategory(value as "Food" | "Clothes" | "Entertainment" | "Payments")}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Food">Food</SelectItem>
                        <SelectItem value="Clothes">Clothes</SelectItem>
                        <SelectItem value="Entertainment">Entertainment</SelectItem>
                        <SelectItem value="Payments">Payments</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddExpense}>Save Expense</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
            <CardTitle>Expense Overview</CardTitle>
            <CardDescription>
                You've spent ₹{totalSpent.toLocaleString('en-IN', {maximumFractionDigits: 0})} out of your ₹{totalExpenseBudget.toLocaleString('en-IN', {maximumFractionDigits: 0})} budget.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            {categories.map(category => (
                <div key={category.name}>
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-md">
                        <category.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{category.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">₹{category.spent.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span> 
                    <span> / ₹{category.budget.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                    </div>
                </div>
                <Progress value={category.budget > 0 ? (category.spent / category.budget) * 100 : 0} className="h-3" />
                </div>
            ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A list of your recent expenses.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                  {transactions.length > 0 ? (
                    transactions.slice(0, 4).map(transaction => {
                      const CategoryIcon = categories.find(c => c.name === transaction.category)?.icon || Utensils;
                      return (
                        <div key={transaction.id} className="flex items-center">
                            <div className="p-3 bg-muted rounded-full mr-4"><CategoryIcon className="w-5 h-5"/></div>
                            <div className="flex-1">
                                <p className="font-medium">{transaction.name}</p>
                                <p className="text-sm text-muted-foreground">{transaction.date}</p>
                            </div>
                            <div className="font-medium">- ₹{transaction.amount.toLocaleString('en-IN')}</div>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground text-center pt-8">No transactions yet. Add one to get started!</p>
                  )}
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
