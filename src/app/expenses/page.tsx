"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Utensils, Shirt, Clapperboard } from "lucide-react";

export default function ExpensesPage() {
  const [monthlyPocketMoney, setMonthlyPocketMoney] = useState(0);
  
  useEffect(() => {
    const storedPocketMoney = Number(localStorage.getItem('monthlyPocketMoney') || '0');
    setMonthlyPocketMoney(storedPocketMoney);
  }, []);

  const totalExpenseBudget = monthlyPocketMoney * 0.7;
  
  const categories = [
      { name: "Food", icon: Utensils, budget: totalExpenseBudget * 0.5, spent: totalExpenseBudget * 0.23 },
      { name: "Clothes", icon: Shirt, budget: totalExpenseBudget * 0.3, spent: totalExpenseBudget * 0.14 },
      { name: "Entertainment", icon: Clapperboard, budget: totalExpenseBudget * 0.2, spent: totalExpenseBudget * 0.23 },
  ];

  const totalSpent = categories.reduce((acc, curr) => acc + curr.spent, 0);

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Expense Tracker</h1>
        <Button>Add Expense</Button>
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
                    <div className="flex items-center">
                        <div className="p-3 bg-muted rounded-full mr-4"><Utensils className="w-5 h-5"/></div>
                        <div className="flex-1">
                            <p className="font-medium">Zomato Order</p>
                            <p className="text-sm text-muted-foreground">Today, 2:45 PM</p>
                        </div>
                        <div className="font-medium">- ₹250</div>
                    </div>
                    <div className="flex items-center">
                        <div className="p-3 bg-muted rounded-full mr-4"><Clapperboard className="w-5 h-5"/></div>
                        <div className="flex-1">
                            <p className="font-medium">Movie Tickets</p>
                            <p className="text-sm text-muted-foreground">Yesterday, 8:00 PM</p>
                        </div>
                        <div className="font-medium">- ₹600</div>
                    </div>
                    <div className="flex items-center">
                        <div className="p-3 bg-muted rounded-full mr-4"><Shirt className="w-5 h-5"/></div>
                        <div className="flex-1">
                            <p className="font-medium">H&M T-Shirt</p>
                            <p className="text-sm text-muted-foreground">3 days ago</p>
                        </div>
                        <div className="font-medium">- ₹500</div>
                    </div>
                     <div className="flex items-center">
                        <div className="p-3 bg-muted rounded-full mr-4"><Utensils className="w-5 h-5"/></div>
                        <div className="flex-1">
                            <p className="font-medium">College Canteen</p>
                            <p className="text-sm text-muted-foreground">4 days ago</p>
                        </div>
                        <div className="font-medium">- ₹120</div>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
