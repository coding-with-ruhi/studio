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
import { useFinance } from "@/hooks/useFinance";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const { 
    monthlyPocketMoney, 
    setMonthlyPocketMoney, 
    expenseAllocation, 
    investmentAllocation, 
    totalSpent, 
    remainingBudget, 
    transactions,
    portfolioValue
  } = useFinance();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pocketMoneyInput, setPocketMoneyInput] = useState(monthlyPocketMoney);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const hasSetPocketMoney = localStorage.getItem('hasSetPocketMoney');
    if (!hasSetPocketMoney) {
      setIsModalOpen(true);
    }
  }, []);

  useEffect(() => {
    setPocketMoneyInput(monthlyPocketMoney);
  }, [monthlyPocketMoney]);

  const handleSavePocketMoney = () => {
    setMonthlyPocketMoney(pocketMoneyInput);
    localStorage.setItem('hasSetPocketMoney', 'true'); 
    setIsModalOpen(false);
  };
  
  if (!mounted) return null;

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold font-headline text-foreground">Welcome back, Student!</h1>
            <p className="text-muted-foreground">Here&apos;s your financial overview for this month.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="outline" className="shadow-sm">
          Adjust Monthly Budget
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pocket Money</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(monthlyPocketMoney)}</div>
            <p className="text-xs text-muted-foreground mt-1">Total budget for current month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available for Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(expenseAllocation)}</div>
             <p className="text-xs text-muted-foreground mt-1">70% allocated for your needs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(portfolioValue)}</div>
            <p className="text-xs text-muted-foreground mt-1">Your current investment pool</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
         <Card className="border-l-4 border-l-orange-500">
            <CardHeader>
                <CardTitle className="flex items-center justify-between text-lg">
                    <span className="flex items-center gap-2 font-headline"><TrendingDown className="h-5 w-5 text-orange-500" /> Expense Tracker</span>
                    <span className="text-sm font-medium text-muted-foreground">Budget: {formatCurrency(expenseAllocation)}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Progress value={expenseAllocation > 0 ? (totalSpent / expenseAllocation) * 100 : 0} className="h-3 shadow-inner" />
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Spent: <span className="font-semibold text-foreground font-body">{formatCurrency(totalSpent)}</span></span>
                        <span className={`${remainingBudget < 0 ? 'text-destructive font-bold' : 'text-muted-foreground'}`}>
                          Remaining: <span className="text-foreground font-body">{formatCurrency(remainingBudget)}</span>
                        </span>
                    </div>
                </div>
                 <Button variant="secondary" className="w-full mt-2 group" asChild>
                    <Link href="/expenses" className="flex items-center justify-center">
                      Manage Expenses <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
         <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-lg">
                <span className="flex items-center gap-2 font-headline"><TrendingUp className="h-5 w-5 text-green-500" /> Investment Zone</span>
                 <span className="text-sm font-medium text-muted-foreground">Monthly Pot: {formatCurrency(investmentAllocation)}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-6">
              {investmentAllocation > 0 
                ? `You have ${formatCurrency(investmentAllocation)} ready to be invested this month. Make it grow!`
                : "Set your pocket money to see your investment potential."}
            </p>
            <Button className="w-full group" asChild>
                <Link href="/investments" className="flex items-center justify-center">
                  Explore Investments <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="font-headline">Recent Transactions</CardTitle>
            <CardDescription>Your latest recorded expenses.</CardDescription>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link href="/expenses">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
           {transactions.length > 0 ? (
            <div className="space-y-4">
              {transactions.slice(0, 3).map(t => (
                <div key={t.id.toString()} className="flex justify-between items-center group cursor-pointer hover:bg-muted/30 p-2 -mx-2 rounded-md transition-colors">
                  <div className="space-y-0.5">
                    <p className="font-medium text-sm group-hover:text-primary transition-colors">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.category} • {t.date}</p>
                  </div>
                  <p className="font-semibold text-sm text-destructive">-{formatCurrency(t.amount)}</p>
                </div>
              ))}
            </div>
           ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-muted/20 rounded-lg border border-dashed border-muted-foreground/20">
                <p className="text-sm text-muted-foreground mb-2">No transactions recorded yet.</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/expenses">Add your first expense</Link>
                </Button>
            </div>
           )}
        </CardContent>
      </Card>


      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline">Monthly Budgeting</DialogTitle>
            <DialogDescription>
              How much pocket money do you have for this month?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="pocket-money" className="text-base">Pocket Money (₹)</Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground font-semibold">₹</span>
                <Input 
                  id="pocket-money" 
                  type="number" 
                  placeholder="e.g., 5000"
                  value={pocketMoneyInput || ''}
                  onChange={(e) => setPocketMoneyInput(Number(e.target.value))}
                  className="pl-7 text-xl font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 p-3 bg-muted/40 rounded-xl border border-muted-foreground/10">
                  <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Needs (70%)</p>
                  <p className="font-bold text-lg">{formatCurrency(pocketMoneyInput * 0.7)}</p>
                </div>
                <div className="space-y-1 p-3 bg-primary/5 rounded-xl border border-primary/20">
                  <p className="text-[10px] uppercase tracking-wider font-bold text-primary">Investing (30%)</p>
                  <p className="font-bold text-lg text-primary">{formatCurrency(pocketMoneyInput * 0.3)}</p>
                </div>
            </div>
            <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20 flex gap-3 text-xs text-blue-700 dark:text-blue-300">
                <TrendingUp className="h-4 w-4 shrink-0 mt-0.5" />
                <p>Following the 70/30 rule helps you build wealth while covering your student needs.</p>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSavePocketMoney} className="w-full h-12 text-lg font-semibold">
              Save & Start Budgeting
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
