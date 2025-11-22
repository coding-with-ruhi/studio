"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { InvestmentAdvisor } from "@/components/investments/InvestmentAdvisor";
import { InvestmentOpportunities } from "@/components/investments/InvestmentOpportunities";
import { CryptoAdvisor } from "@/components/investments/CryptoAdvisor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Building2, Landmark } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

export default function InvestmentsPage() {

  return (
    <AppLayout>
      <Tabs defaultValue="overview">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold font-headline">Investment Hub</h1>
                <p className="text-muted-foreground">Your personal CFO for smart micro-investing.</p>
            </div>
            <TabsList className="grid grid-cols-3 w-full max-w-md">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="advisor">Stocks Advisor</TabsTrigger>
                <TabsTrigger value="crypto">Crypto Advisor</TabsTrigger>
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

        </TabsContent>
        <TabsContent value="advisor">
            <InvestmentAdvisor />
        </TabsContent>
        <TabsContent value="crypto">
            <CryptoAdvisor />
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}
