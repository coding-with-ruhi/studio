
"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Utensils, Shirt, Clapperboard } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Define interfaces for our data structures
interface Transaction {
  id: number;
  name: string;
  category: "Food" | "Clothes" | "Entertainment";
  amount: number;
  date: string;
}

interface Category {
  name: "Food" | "Clothes" | "Entertainment";
  icon: React.ElementType;
  budget: number;
  spent: number;
}


const initialTransactions: Transaction[] = [
    { id: 1, name: "Zomato Order", category: "Food", amount: 250, date: "Today, 2:45 PM" },
    { id: 2, name: "Movie Tickets", category: "Entertainment", amount: 600, date: "Yesterday, 8:00 PM" },
    { id: 3, name: "H&M T-Shirt", category: "Clothes", amount: 500, date: "3 days ago" },
    { id: 4, name: "College Canteen", category: "Food", amount: 120, date: "4 days ago" },
];


export default function ExpensesPage() {
  const [monthlyPocketMoney, setMonthlyPocketMoney] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form state
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState<number | ''>('');
  const [expenseCategory, setExpenseCategory] = useState<string>("");

  useEffect(() => {
    const storedPocketMoney = Number(localStorage.getItem('monthlyPocketMoney') || '0');
    setMonthlyPocketMoney(storedPocketMoney);

    const storedTransactions = localStorage.getItem('transactions');
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    } else {
      setTransactions(initialTransactions);
    }
  }, []);

  useEffect(() => {
    // Persist transactions to localStorage whenever they change
    if(transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);


  const handleAddExpense = () => {
    if (!expenseName || !expenseAmount || !expenseCategory) {
      alert("Please fill out all fields.");
      return;
    }
    
    const newTransaction: Transaction = {
      id: Date.now(),
      name: expenseName,
      amount: Number(expenseAmount),
      category: expenseCategory as "Food" | "Clothes" | "Entertainment",
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    };

    setTransactions(prev => [newTransaction, ...prev]);

    // Reset form and close dialog
    setExpenseName("");
    setExpenseAmount('');
    setExpenseCategory("");
    setIsDialogOpen(false);
  };
  
  const totalExpenseBudget = monthlyPocketMoney * 0.7;

  const foodSpent = transactions.filter(t => t.category === "Food").reduce((acc, t) => acc + t.amount, 0);
  const clothesSpent = transactions.filter(t => t.category === "Clothes").reduce((acc, t) => acc + t.amount, 0);
  const entertainmentSpent = transactions.filter(t => t.category === "Entertainment").reduce((acc, t) => acc + t.amount, 0);
  
  const categories: Category[] = [
      { name: "Food", icon: Utensils, budget: totalExpenseBudget * 0.5, spent: foodSpent },
      { name: "Clothes", icon: Shirt, budget: totalExpenseBudget * 0.3, spent: clothesSpent },
      { name: "Entertainment", icon: Clapperboard, budget: totalExpenseBudget * 0.2, spent: entertainmentSpent },
  ];

  const totalSpent = categories.reduce((acc, curr) => acc + curr.spent, 0);

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Expense Tracker</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Expense</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a New Expense</DialogTitle>
              <DialogDescription>
                Track your spending to stay on budget.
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
                 <Select value={expenseCategory} onValueChange={setExpenseCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Food">Food</SelectItem>
                    <SelectItem value="Clothes">Clothes</SelectItem>
                    <SelectItem value="Entertainment">Entertainment</SelectItem>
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
                    <span className="font-semibold text-foreground">₹{category.spent.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span> / ₹{category.budget.toLocaleString('en-IN', {maximumFractionDigits: 0})}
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
                  {transactions.slice(0, 4).map(transaction => {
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
                  })}
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
