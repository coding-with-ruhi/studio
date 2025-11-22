"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getInvestmentRecommendations } from "@/ai/flows/investment-recommendations";
import type { InvestmentRecommendationsOutput } from "@/ai/flows/investment-recommendations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Loader2, Sparkles, Building2, Landmark, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePersistentState } from "@/hooks/usePersistentState";

interface Transaction {
  id: number;
  name: string;
  category: "Food" | "Clothes" | "Entertainment" | "Payments";
  amount: number;
  date: string;
}

const formSchema = z.object({
  riskAppetite: z.enum(['low', 'medium', 'high'], {required_error: "Please select your risk appetite."}),
  investmentPreferences: z.string().optional(),
});

export function InvestmentAdvisor() {
  const [recommendations, setRecommendations] = useState<InvestmentRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [monthlyPocketMoney] = usePersistentState('monthlyPocketMoney', 0);
  const [transactions] = usePersistentState<Transaction[]>('transactions', []);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      riskAppetite: "low",
      investmentPreferences: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);

    const input = {
        monthlyPocketMoney: monthlyPocketMoney,
        amountInvestedThisMonth: monthlyPocketMoney * 0.3, // Example calculation
        riskAppetite: values.riskAppetite,
        investmentPreferences: values.investmentPreferences || undefined,
        transactions: transactions.map(({name, category, amount}) => ({name, category, amount})),
    };

    try {
        const result = await getInvestmentRecommendations(input);
        if (!result || !result.recommendedCompanies || !result.recommendedMutualFunds || !result.savingsAdvice) {
          throw new Error("The AI model returned an invalid response.");
        }
        setRecommendations(result);
    } catch (error) {
        console.error("Error getting recommendations:", error);
        toast({
            title: "Error",
            description: "Failed to get recommendations. The AI model might be unavailable. Please try again later.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary w-5 h-5"/>
            AI Financial Coach
          </CardTitle>
          <CardDescription>
            Get personalized investment and savings recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="riskAppetite"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Appetite</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your risk tolerance" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="investmentPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investment Preferences (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Tech sector, ESG companies" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  "Get Recommendations"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Your Recommendations</CardTitle>
            <CardDescription>Based on your inputs, here are some suggestions.</CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading && (
                <div className="flex justify-center items-center h-full min-h-[200px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
            {recommendations && (
                <div className="space-y-6">
                     <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-400"/> AI Savings Advice</h3>
                        <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{recommendations.savingsAdvice}</p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2"><Building2 className="w-4 h-4 text-muted-foreground"/> Recommended Companies</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                           {recommendations.recommendedCompanies.map(c => <li key={c}><span className="text-foreground font-medium">{c}</span></li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2"><Landmark className="w-4 h-4 text-muted-foreground"/> Recommended Mutual Funds</h3>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            {recommendations.recommendedMutualFunds.map(mf => <li key={mf}><span className="text-foreground font-medium">{mf}</span></li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Rationale</h3>
                        <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{recommendations.recommendationRationale}</p>
                    </div>
                </div>
            )}
            {!isLoading && !recommendations && (
                <div className="text-center text-muted-foreground h-full min-h-[200px] flex items-center justify-center">
                    <p>Your recommendations will appear here.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
