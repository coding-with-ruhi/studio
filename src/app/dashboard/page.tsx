
"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, DollarSign, Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { usePersistentState } from "@/hooks/usePersistentState";

interface Transaction {
  id: number;
  name: string;
  category: "Food" | "Clothes" | "Entertainment";
  amount: number;
  date: string;
}

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pocketMoneyInput, setPocketMoneyInput] = useState(0);
  
  const [monthlyPocketMoney, setMonthlyPocketMoney] = usePersistentState('monthlyPocketMoney', 0);
  const [transactions, setTransactions] = usePersistentState<Transaction[]>('transactions', []);

  useEffect(() => {
    // This effect runs once on mount to check if pocket money is set
    // It uses a separate flag in localStorage to avoid re-prompting on every visit
    const isFirstTime = !localStorage.getItem('hasSetPocketMoney');
    if (isFirstTime) {
      setIsModalOpen(true);
    }
    
    // Set the input field to the current pocket money value
    setPocketMoneyInput(monthlyPocketMoney);
  }, []); // Empty dependency array ensures this runs only once on mount

  const handleSavePocketMoney = () => {
    setMonthlyPocketMoney(pocketMoneyInput);
    // Mark that the user has set the pocket money at least once
    localStorage.setItem('hasSetPocketMoney', 'true'); 
    setIsModalOpen(false);
  };
  
  const investmentAllocation = monthlyPocketMoney * 0.3;
  const expenseAllocation = monthlyPocketMoney * 0.7;

  const spentAmount = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const remainingBudget = expenseAllocation - spentAmount;

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold font-headline">Welcome back, Student!</h1>
            <p className="text-muted-foreground">Here's your financial overview for this month.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>Set Monthly Budget</Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pocket Money</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{monthlyPocketMoney.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
            <p className="text-xs text-muted-foreground">This month's budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{spentAmount.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
             <p className={`text-xs ${expenseAllocation > 0 ? (spentAmount > expenseAllocation ? 'text-destructive' : 'text-muted-foreground') : 'text-muted-foreground'}`}>
                {expenseAllocation > 0 ? ((spentAmount / expenseAllocation) * 100).toFixed(0) : 0}% of expense budget
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">For Investment</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{investmentAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
            <p className="text-xs text-muted-foreground">30% auto-allocated</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-green-900/20 border-green-500/30">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-green-300">
                <span className="flex items-center gap-2"><TrendingUp /> Investment (30%)</span>
                <span className="text-lg font-bold">₹{investmentAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-200/80 mb-4">
              Your investment allocation is ready. Explore mutual funds and SIPs in the Investment tab.
            </p>
            <Button variant="ghost" className="text-green-300 hover:bg-green-900/50 hover:text-green-200" asChild>
                <Link href="/investments">Ready to Invest <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-red-900/20 border-red-500/30">
             <CardHeader>
                <CardTitle className="flex items-center justify-between text-red-300">
                    <span className="flex items-center gap-2"><DollarSign /> Expenses (70%)</span>
                    <span className="text-lg font-bold">₹{expenseAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-red-200/80">Spent</span>
                    <span className="font-medium text-red-100">₹{spentAmount.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </div>
                 <Progress value={expenseAllocation > 0 ? (spentAmount / expenseAllocation) * 100 : 0} className="h-2 bg-red-500/20 [&>div]:bg-red-400" />
                <div className="flex justify-between items-center text-sm">
                    <span className="text-red-200/80">Remaining</span>
                    <span className={`font-medium ${remainingBudget < 0 ? 'text-destructive-foreground' : 'text-red-100'}`}>
                        ₹{remainingBudget.toLocaleString('en-IN', {maximumFractionDigits: 0})}
                    </span>
                </div>
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Expense Categories</CardTitle>
            <CardDescription>Track your spending across different categories</CardDescription>
          </div>
          <Button asChild>
            <Link href="/expenses">+ Add Expense</Link>
          </Button>
        </CardHeader>
        <CardContent>
           <p className="text-sm text-muted-foreground">Expense category breakdown will be shown here.</p>
        </CardContent>
      </Card>


      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Set Your Monthly Pocket Money</DialogTitle>
            <DialogDescription>
              Enter your total pocket money for this month. We'll help you budget it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-4">
            <Label htmlFor="pocket-money">Pocket Money (₹)</Label>
            <Input 
              id="pocket-money" 
              type="number" 
              placeholder="e.g., 5000"
              value={pocketMoneyInput || ''}
              onChange={(e) => setPocketMoneyInput(Number(e.target.value))}
            />
          </div>
          <DialogFooter>
            <Button onClick={handleSavePocketMoney}>Save & Start</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
