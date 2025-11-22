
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
  category: "Food" | "Clothes" | "Entertainment" | "Payments";
  amount: number;
  date: string;
}

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pocketMoneyInput, setPocketMoneyInput] = useState(0);
  
  const [monthlyPocketMoney, setMonthlyPocketMoney] = usePersistentState('monthlyPocketMoney', 0);
  const [transactions, setTransactions] = usePersistentState<Transaction[]>('transactions', []);

  useEffect(() => {
    // This effect should only run on the client after hydration
    const timer = setTimeout(() => {
        const hasSetPocketMoney = localStorage.getItem('hasSetPocketMoney');
        if (!hasSetPocketMoney) {
          setIsModalOpen(true);
        }
    }, 0);
    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    // Sync input field with state whenever it changes
    setPocketMoneyInput(monthlyPocketMoney);
  }, [monthlyPocketMoney]);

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
            <p className="text-xs text-muted-foreground">This month's total budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available for Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{expenseAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
             <p className="text-xs text-muted-foreground">70% of your total budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Allocated for Investment</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{investmentAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
            <p className="text-xs text-muted-foreground">30% auto-allocated</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><TrendingDown /> Expense Tracker</span>
                    <span className="text-lg font-bold text-muted-foreground">Budget: ₹{expenseAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Progress value={expenseAllocation > 0 ? (spentAmount / expenseAllocation) * 100 : 0} className="h-3" />
                    <div className="flex justify-between items-center text-sm font-medium">
                        <span className="text-muted-foreground">Spent: <span className="text-foreground">₹{spentAmount.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span></span>
                        <span className={`text-muted-foreground ${remainingBudget < 0 ? 'text-destructive' : ''}`}>Remaining: <span className="text-foreground">₹{remainingBudget.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span></span>
                    </div>
                </div>
                 <Button variant="outline" className="w-full" asChild>
                    <Link href="/expenses">Manage Expenses <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2"><TrendingUp /> Investment Zone</span>
                 <span className="text-lg font-bold text-muted-foreground">Pot: ₹{investmentAllocation.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Your investment allocation is ready. Explore mutual funds and SIPs with our AI Advisor.
            </p>
            <Button className="w-full" asChild>
                <Link href="/investments">Explore Investments <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your latest recorded expenses.</CardDescription>
          </div>
          <Button asChild variant="secondary">
            <Link href="/expenses">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
           {transactions.length > 0 ? (
            <div className="space-y-3">
              {transactions.slice(0,3).map(t => (
                <div key={t.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.category}</p>
                  </div>
                  <p className="font-medium text-lg">- ₹{t.amount.toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
           ) : (
            <p className="text-sm text-muted-foreground text-center py-4">You haven't added any expenses this month.</p>
           )}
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

    
