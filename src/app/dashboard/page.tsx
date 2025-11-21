"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IndianRupee, TrendingUp, TrendingDown, Bell } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


const financialData = [
  { name: 'Week 1', spent: 400, invested: 150 },
  { name: 'Week 2', spent: 300, invested: 150 },
  { name: 'Week 3', spent: 200, invested: 150 },
  { name: 'Week 4', spent: 500, invested: 150 },
];

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pocketMoneyInput, setPocketMoneyInput] = useState(0);
  const [monthlyPocketMoney, setMonthlyPocketMoney] = useState(0);

  useEffect(() => {
    // Mock check for first day of month or if pocket money is not set
    const storedPocketMoney = localStorage.getItem('monthlyPocketMoney');
    if (!storedPocketMoney) {
        setIsModalOpen(true);
    } else {
        setMonthlyPocketMoney(Number(storedPocketMoney));
    }
  }, []);

  const handleSavePocketMoney = () => {
    setMonthlyPocketMoney(pocketMoneyInput);
    localStorage.setItem('monthlyPocketMoney', String(pocketMoneyInput));
    setIsModalOpen(false);
  };
  
  const investedAmount = monthlyPocketMoney * 0.3;
  const expensesAmount = monthlyPocketMoney * 0.7;
  // Mock spent amount
  const [spentAmount, setSpentAmount] = useState(1200);

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Welcome back, Student!</h1>
        <Button onClick={() => setIsModalOpen(true)}>Set Monthly Budget</Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pocket Money</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{monthlyPocketMoney.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">for this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Amount Spent</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{spentAmount.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">out of ₹{expensesAmount.toLocaleString('en-IN')} allowed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Amount Invested</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{investedAmount.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">30% of your budget</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>Monthly Overview</CardTitle>
                <CardDescription>Your spending and investment activity this month.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={financialData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                        <Tooltip
                            cursor={{fill: 'hsl(var(--muted))'}}
                            contentStyle={{
                                background: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "var(--radius)",
                            }}
                        />
                        <Legend wrapperStyle={{fontSize: "12px"}} />
                        <Bar dataKey="spent" name="Spent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="invested" name="Invested" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Notifications & Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertTitle>SIP due soon!</AlertTitle>
              <AlertDescription>
                Your next SIP payment for 'Nifty 50 Index Fund' is due in 3 days.
              </AlertDescription>
            </Alert>
             <Alert variant="destructive">
              <Bell className="h-4 w-4" />
              <AlertTitle>Entertainment budget near limit!</AlertTitle>
              <AlertDescription>
                You've spent 90% of your entertainment budget.
              </AlertDescription>
            </Alert>
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertTitle>Financial Tip</AlertTitle>
              <AlertDescription>
                Consider setting up a recurring investment to build your portfolio consistently.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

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
