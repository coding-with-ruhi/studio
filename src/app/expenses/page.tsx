"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Utensils, Shirt, Clapperboard, Users, Plus, IndianRupee } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFinance } from "@/hooks/useFinance";
import { ScanBill, ExtractedExpense } from "@/components/expenses/ScanBill";
import { formatCurrency } from "@/lib/utils";
import { TransactionCategory } from "@/lib/constants";

const categoryIcons: Record<string, any> = {
  Food: Utensils,
  Clothes: Shirt,
  Entertainment: Clapperboard,
  Payments: Users,
  Other: Plus,
};

export default function ExpensesPage() {
  const { 
    transactions, 
    addTransaction, 
    expenseAllocation, 
    categoryBudgets, 
    spentByCategory,
    totalSpent 
  } = useFinance();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isScanned, setIsScanned] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { toast } = useToast();

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState<number | ''>('');
  const [expenseCategory, setExpenseCategory] = useState<TransactionCategory | "">("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAddExpense = () => {
    if (!expenseName || !expenseAmount || !expenseCategory) {
      toast({
        title: "Missing Fields",
        description: "Please fill out all expense details.",
        variant: "destructive",
      });
      return;
    }
    
    addTransaction({
      name: expenseName,
      amount: Number(expenseAmount),
      category: expenseCategory as TransactionCategory,
    });

    const categoryBudget = categoryBudgets[expenseCategory as keyof typeof categoryBudgets];
    const categorySpent = (spentByCategory[expenseCategory as TransactionCategory] || 0) + Number(expenseAmount);
    
    if (categoryBudget > 0 && categorySpent / categoryBudget > 0.9) {
        toast({
            title: `Budget Alert: ${expenseCategory}`,
            description: `You've used over 90% of your ${expenseCategory.toLowerCase()} budget!`,
            variant: "destructive",
        });
    } else {
      toast({
        title: "Expense Added",
        description: `Successfully recorded ${expenseName}.`,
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
  };
  
  const handleScannedData = (data: ExtractedExpense) => {
    setExpenseName(data.name);
    setExpenseAmount(data.amount);
    setExpenseCategory(data.category as TransactionCategory);
    setIsScanned(true);
    setIsDialogOpen(true);
  };

  if (!mounted) return null;

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline">Expense Tracker</h1>
          <p className="text-muted-foreground font-body">Manage your daily spending.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
            <ScanBill onScan={handleScannedData}/>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (!open) {
                    resetForm();
                    setIsScanned(false);
                }
            }}>
              <DialogTrigger asChild>
                <Button className="flex-1 sm:flex-none">
                  <Plus className="mr-2 h-4 w-4" /> Add Expense
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="text-xl font-headline">
                    {isScanned ? 'Review Scanned Receipt' : 'Manual Entry'}
                  </DialogTitle>
                  <DialogDescription>
                    {isScanned ? 'AI has extracted these details. Please verify.' : 'Record your spending to stay within budget.'}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">What did you buy?</Label>
                    <Input id="name" placeholder="e.g., Starbucks Coffee" value={expenseName} onChange={e => setExpenseName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (₹)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input id="amount" type="number" placeholder="150" className="pl-9" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value === '' ? '' : Number(e.target.value))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                     <Select value={expenseCategory} onValueChange={(value) => setExpenseCategory(value as TransactionCategory)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Food">Food</SelectItem>
                        <SelectItem value="Clothes">Clothes</SelectItem>
                        <SelectItem value="Entertainment">Entertainment</SelectItem>
                        <SelectItem value="Payments">Payments</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto">Cancel</Button>
                  <Button onClick={handleAddExpense} className="w-full sm:w-auto">Save Expense</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50">
            <CardHeader>
            <CardTitle className="font-headline">Monthly Overview</CardTitle>
            <CardDescription>
                Spent <span className="font-bold text-foreground font-body">{formatCurrency(totalSpent)}</span> of <span className="font-bold text-foreground font-body">{formatCurrency(expenseAllocation)}</span> budget.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            {Object.entries(categoryBudgets).map(([name, budget]) => {
                const spent = spentByCategory[name as TransactionCategory] || 0;
                const Icon = categoryIcons[name] || Plus;
                const percentage = budget > 0 ? (spent / budget) * 100 : 0;
                
                return (
                    <div key={name} className="space-y-2">
                      <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-md">
                                <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <span className="font-medium text-sm">{name}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            <span className="font-semibold text-foreground font-body">{formatCurrency(spent)}</span> 
                            <span> / {formatCurrency(budget)}</span>
                          </div>
                      </div>
                      <Progress value={percentage} className={`h-2 ${percentage > 90 ? 'bg-destructive/20' : ''}`} />
                    </div>
                );
            })}
            </CardContent>
        </Card>

        <Card className="bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline">Transaction History</CardTitle>
                  <CardDescription>Your recent expenses.</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-0 relative">
                  {transactions.length > 0 ? (
                    <div className="space-y-4">
                      {transactions.map(transaction => {
                        const Icon = categoryIcons[transaction.category] || Plus;
                        return (
                          <div key={transaction.id.toString()} className="flex items-center group p-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors">
                              <div className="p-3 bg-muted rounded-full mr-4 group-hover:bg-primary/20 transition-colors">
                                <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary"/>
                              </div>
                              <div className="flex-1">
                                  <p className="font-medium text-sm">{transaction.name}</p>
                                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                              </div>
                              <div className="font-bold text-sm text-destructive">-{formatCurrency(transaction.amount)}</div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="py-20 text-center space-y-3">
                      <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <IndianRupee className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">No transactions yet. Start adding your expenses!</p>
                    </div>
                  )}
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
