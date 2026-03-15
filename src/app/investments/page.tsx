"use client";

import { useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { InvestmentAdvisor } from "@/components/investments/InvestmentAdvisor";
import { InvestmentOpportunities } from "@/components/investments/InvestmentOpportunities";
import { CryptoAdvisor } from "@/components/investments/CryptoAdvisor";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { IndianRupee, Building2, Landmark, TrendingUp, Wallet, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFinance } from "@/hooks/useFinance";
import { formatCurrency } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export default function InvestmentsPage() {
  const { 
    portfolio, 
    portfolioValue, 
    portfolioGain, 
    portfolioGainPercent,
    investmentAllocation,
  } = useFinance();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const stocksValue = portfolio.filter(i => i.type === 'stock').reduce((acc, i) => acc + i.value, 0);
  const mfValue = portfolio.filter(i => i.type === 'mf').reduce((acc, i) => acc + i.value, 0);
  const cryptoValue = portfolio.filter(i => i.type === 'crypto').reduce((acc, i) => acc + i.value, 0);

  return (
    <AppLayout>
      <Tabs defaultValue="overview" className="space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">Investment Hub</h1>
                <p className="text-muted-foreground font-body">Manage and grow your micro-savings.</p>
            </div>
            <TabsList className="grid grid-cols-3 w-full max-w-md bg-muted/50 p-1">
                <TabsTrigger value="overview">Portfolio</TabsTrigger>
                <TabsTrigger value="advisor">AI Stocks</TabsTrigger>
                <TabsTrigger value="crypto">Crypto</TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                        <Wallet className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-body">{formatCurrency(portfolioValue)}</div>
                        <div className={`text-xs mt-1 flex items-center gap-1 ${portfolioGain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {portfolioGain >= 0 ? <ArrowUpRight className="h-3 w-3" /> : null}
                            {portfolioGain >= 0 ? '+' : ''}{formatCurrency(portfolioGain)} ({portfolioGainPercent.toFixed(2)}%)
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Stocks</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-body">{formatCurrency(stocksValue)}</div>
                        <p className="text-xs text-muted-foreground mt-1">{portfolio.filter(i => i.type === 'stock').length} Holdings</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Mutual Funds</CardTitle>
                        <Landmark className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-body">{formatCurrency(mfValue)}</div>
                        <p className="text-xs text-muted-foreground mt-1">{portfolio.filter(i => i.type === 'mf').length} Holdings</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Crypto</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-body">{formatCurrency(cryptoValue)}</div>
                        <p className="text-xs text-muted-foreground mt-1">{portfolio.filter(i => i.type === 'crypto').length} Assets</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="font-headline">Your Holdings</CardTitle>
                  <CardDescription>Performance of your individual investments.</CardDescription>
                </CardHeader>
                <CardContent>
                  {portfolio.length > 0 ? (
                    <div className="space-y-4">
                      {portfolio.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg bg-card/30 hover:bg-card/60 transition-colors">
                           <div className="flex items-center gap-3">
                              <div className="p-2 bg-muted rounded-full">
                                {item.type === 'stock' ? <Building2 className="h-4 w-4" /> : item.type === 'mf' ? <Landmark className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
                              </div>
                              <div>
                                <p className="font-semibold text-sm">{item.name}</p>
                                <p className="text-[10px] text-muted-foreground uppercase">{item.type}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="font-bold text-sm font-body">{formatCurrency(item.value)}</p>
                              <p className={`text-[10px] font-medium ${item.gain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {item.gain >= 0 ? '+' : ''}{formatCurrency(item.gain)}
                              </p>
                           </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed">
                      <TrendingUp className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                      <p className="text-muted-foreground text-sm">You haven't made any investments yet.</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Month Progress</CardTitle>
                  <CardDescription>Available to invest: 30% of pocket money.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Investment Potential</span>
                      <span className="font-bold">{formatCurrency(investmentAllocation)}</span>
                    </div>
                    <Progress value={portfolioValue > 0 ? (portfolioValue / (investmentAllocation || 1)) * 100 : 0} className="h-2" />
                  </div>
                  
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/20 space-y-2">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider">AI Insight</p>
                    <p className="text-sm text-balance">
                      {portfolioValue < investmentAllocation 
                        ? `You still have ${formatCurrency(investmentAllocation - portfolioValue)} left to reach your monthly investment goal!` 
                        : "Great job! You've reached your investment goal for this month. Consistency is key."}
                    </p>
                  </div>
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
