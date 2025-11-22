"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "genkit/zod";
import { getCryptoRecommendations } from "@/ai/flows/crypto-recommendations";
import type { CryptoRecommendationsOutput } from "@/ai/flows/crypto-recommendations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Loader2, Sparkles, BrainCircuit, BarChart, Calendar, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  investmentBudget: z.coerce.number().positive({ message: "Please enter a valid amount." }),
  riskLevel: z.enum(['Low', 'Medium', 'High'], { required_error: "Please select your risk level." }),
  investmentDuration: z.enum(['Short-term', 'Mid-term', 'Long-term'], { required_error: "Please select your investment duration." }),
});

export function CryptoAdvisor() {
  const [recommendations, setRecommendations] = useState<CryptoRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      investmentBudget: 1000,
      riskLevel: "Low",
      investmentDuration: "Long-term",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);

    try {
        const result = await getCryptoRecommendations(values);
        if (!result || !result.portfolio) {
          throw new Error("The AI model returned an invalid response.");
        }
        setRecommendations(result);
    } catch (error) {
        console.error("Error getting crypto recommendations:", error);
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
            AI Crypto Advisor
          </CardTitle>
          <CardDescription>
            Get a personalized crypto portfolio recommendation for students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="investmentBudget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investment Budget (₹)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="e.g., 1000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="riskLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your risk tolerance" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="investmentDuration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investment Duration</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your investment horizon" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Short-term">Short-term (3-6 months)</SelectItem>
                        <SelectItem value="Mid-term">Mid-term (6-18 months)</SelectItem>
                        <SelectItem value="Long-term">Long-term (2+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  "Get Crypto Recommendations"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Your Crypto Recommendations</CardTitle>
            <CardDescription>Based on your inputs, here's a suggested portfolio.</CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading && (
                <div className="flex justify-center items-center h-full min-h-[300px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
            {recommendations && (
                <div className="space-y-6">
                    <div>
                        <h3 className="font-semibold mb-2 text-primary">🔍 Summary</h3>
                        <p className="text-sm text-muted-foreground">{recommendations.summary}</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-primary">📊 Recommended Portfolio & Allocation (₹)</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                           <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md"><span>🪙 Bitcoin</span> <span className="font-bold">{recommendations.portfolio.bitcoin}% (~₹{recommendations.allocation.bitcoin})</span></div>
                           <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md"><span>🌐 Ethereum</span> <span className="font-bold">{recommendations.portfolio.ethereum}% (~₹{recommendations.allocation.ethereum})</span></div>
                           <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md"><span>⚡ Solana/Polygon</span> <span className="font-bold">{recommendations.portfolio.solanaOrPolygon}% (~₹{recommendations.allocation.solanaOrPolygon})</span></div>
                           <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md"><span>🔒 Stablecoins</span> <span className="font-bold">{recommendations.portfolio.stablecoins}% (~₹{recommendations.allocation.stablecoins})</span></div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2 text-primary"><BarChart /> Growth Expectations</h3>
                        <div className="text-sm space-y-1 text-muted-foreground">
                            <p><span className="font-medium text-foreground">Best Case:</span> {recommendations.growthExpectations.bestCase}</p>
                            <p><span className="font-medium text-foreground">Expected:</span> {recommendations.growthExpectations.expected}</p>
                            <p><span className="font-medium text-foreground">Worst Case:</span> {recommendations.growthExpectations.worstCase}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2 text-primary"><BrainCircuit /> Why this Portfolio Works</h3>
                        <p className="text-sm text-muted-foreground">{recommendations.rationale}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2 flex items-center gap-2 text-primary"><Calendar /> Plan of Action</h3>
                        <ul className="text-sm space-y-2 list-disc list-inside text-muted-foreground">
                            <li><span className="font-medium text-foreground">How to Buy:</span> {recommendations.planOfAction.buyingMethod}</li>
                            <li><span className="font-medium text-foreground">Strategy:</span> {recommendations.planOfAction.sipOrLumpSum}</li>
                            <li><span className="font-medium text-foreground">Hold For:</span> {recommendations.planOfAction.holdingPeriod}</li>
                            <li><span className="font-medium text-foreground">Review:</span> {recommendations.planOfAction.reviewSchedule}</li>
                        </ul>
                    </div>
                    <div className="p-3 bg-destructive/10 border-l-4 border-destructive rounded-r-md">
                        <div className="flex items-start gap-3">
                             <AlertTriangle className="h-5 w-5 text-destructive mt-1"/>
                             <div>
                                 <h4 className="font-semibold text-destructive">⚠️ Disclaimer</h4>
                                 <p className="text-xs text-destructive/80">{recommendations.disclaimer}</p>
                             </div>
                        </div>
                    </div>
                </div>
            )}
            {!isLoading && !recommendations && (
                <div className="text-center text-muted-foreground h-full min-h-[300px] flex items-center justify-center">
                    <p>Your crypto recommendations will appear here.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
