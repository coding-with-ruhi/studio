"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { InvestmentAdvisor } from "@/components/investments/InvestmentAdvisor";
import { InvestmentOpportunities } from "@/components/investments/InvestmentOpportunities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, ArrowUpRight, ArrowDownRight, PieChart, Landmark, Building2, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const portfolio = {
  totalValue: 15500,
  totalGain: 500,
  totalGainPercentage: 3.33,
  investments: [
    { name: "Reliance Industries", value: 5000, gain: 250, type: "stock" },
    { name: "Tata Motors", value: 3000, gain: -100, type: "stock" },
    { name: "Nifty 50 Index Fund", value: 7500, gain: 350, type: "mf" },
  ]
};

const topMovers = [
  { name: "Zomato", change: 5.2, isUp: true, type: "stock" },
  { name: "Paytm (One97)", change: -3.1, isUp: false, type: "stock" },
  { name: "Parag Parikh Flexi Cap", change: 1.8, isUp: true, type: "mf" },
  { name: "Quant Small Cap Fund", change: 2.5, isUp: true, type: "mf" },
]

export default function InvestmentsPage() {

  return (
    <AppLayout>
      <Tabs defaultValue="overview">
        <div className="flex items-center justify-between">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold font-headline">Investment Hub</h1>
                <p className="text-muted-foreground">Your personal CFO for smart micro-investing.</p>
            </div>
            <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="advisor">AI Advisor</TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{portfolio.totalValue.toLocaleString('en-IN')}</div>
                        <p className={`text-xs ${portfolio.totalGain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {portfolio.totalGain >= 0 ? '+' : ''}₹{portfolio.totalGain.toLocaleString('en-IN')} ({portfolio.totalGainPercentage.toFixed(2)}%)
                        </p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Stocks</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{portfolio.investments.filter(i=>i.type==='stock').reduce((acc, i) => acc + i.value, 0).toLocaleString('en-IN')}</div>
                        <p className="text-xs text-muted-foreground">2 Holdings</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Mutual Funds</CardTitle>
                        <Landmark className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{portfolio.investments.filter(i=>i.type==='mf').reduce((acc, i) => acc + i.value, 0).toLocaleString('en-IN')}</div>
                        <p className="text-xs text-muted-foreground">1 Holding</p>
                    </CardContent>
                </Card>
            </div>
            
            <InvestmentOpportunities />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>My Investments</CardTitle>
                        <CardDescription>Your current portfolio holdings.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {portfolio.investments.map(inv => (
                            <div key={inv.name} className="flex items-center">
                                <div className="p-3 bg-muted rounded-full mr-4">
                                    {inv.type === 'stock' ? <Building2 className="w-5 h-5"/> : <Landmark className="w-5 h-5"/>}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{inv.name}</p>
                                    <p className="text-sm text-muted-foreground">Value: ₹{inv.value.toLocaleString('en-IN')}</p>
                                </div>
                                <div className={`text-right font-medium ${inv.gain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    <p>{inv.gain >= 0 ? '+' : ''}₹{inv.gain.toLocaleString('en-IN')}</p>
                                    <p className="text-xs">({(inv.gain / (inv.value - inv.gain) * 100).toFixed(2)}%)</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Top Movers</CardTitle>
                        <CardDescription>Popular stocks and funds among students.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         {topMovers.map(mover => (
                            <div key={mover.name} className="flex items-center">
                                <div className="p-3 bg-muted rounded-full mr-4">
                                     {mover.type === 'stock' ? <Building2 className="w-5 h-5"/> : <Landmark className="w-5 h-5"/>}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{mover.name}</p>
                                    <p className="text-sm text-muted-foreground">{mover.type === 'stock' ? 'Stock' : 'Mutual Fund'}</p>
                                </div>
                                <div className={`flex items-center font-medium ${mover.isUp ? 'text-green-500' : 'text-red-500'}`}>
                                    {mover.isUp ? <ArrowUpRight className="h-4 w-4 mr-1"/> : <ArrowDownRight className="h-4 w-4 mr-1"/>}
                                    {mover.change.toFixed(2)}%
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

        </TabsContent>
        <TabsContent value="advisor">
            <InvestmentAdvisor />
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}
