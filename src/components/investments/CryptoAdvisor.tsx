
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getBeginnerCryptoPathway } from "@/ai/flows/crypto-recommendations";
import type { BeginnerCryptoPathwayOutput } from "@/ai/flows/crypto-recommendations";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Wand2, BookOpen, ShieldCheck, Milestone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  hasWallet: z.enum(["yes", "no"], { required_error: "Please tell us if you have a wallet." }),
  monthlyBudget: z.preprocess(
    (val) => Number(String(val)),
    z.number().min(0, "Budget must be a positive number.").optional()
  ),
  riskTolerance: z.enum(["low", "medium", "high"]).optional(),
  interests: z.string().optional(),
});

export function CryptoAdvisor() {
  const [pathway, setPathway] = useState<BeginnerCryptoPathwayOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hasWallet: undefined,
      monthlyBudget: undefined,
      riskTolerance: undefined,
      interests: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPathway(null);

    const input = {
      hasWallet: values.hasWallet === "yes",
      monthlyBudget: values.monthlyBudget,
      riskTolerance: values.riskTolerance,
      interests: values.interests,
    };

    try {
      const result = await getBeginnerCryptoPathway(input);
      if (!result || !result.beginnerCryptoPathway) {
        throw new Error("The AI model returned an invalid response.");
      }
      setPathway(result);
    } catch (error) {
      console.error("Error getting crypto pathway:", error);
      toast({
        title: "Error",
        description: "Failed to get your pathway. The AI model might be unavailable. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary w-5 h-5" />
            Your Crypto Coach
          </CardTitle>
          <CardDescription>Answer a few questions to get your personalized starting guide.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="hasWallet"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Do you have a crypto wallet (like MetaMask)?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex gap-4"
                      >
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="yes" />
                          </FormControl>
                          <FormLabel className="font-normal">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="no" />
                          </FormControl>
                          <FormLabel className="font-normal">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="monthlyBudget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Monthly Budget for Investing (Optional)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 500" {...field} value={field.value ?? ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="riskTolerance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Tolerance (Optional)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="How much risk are you comfortable with?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low - Just want to learn safely</SelectItem>
                        <SelectItem value="medium">Medium - Okay with some ups and downs</SelectItem>
                        <SelectItem value="high">High - Willing to take bigger risks for bigger potential returns</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Any Specific Interests? (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Bitcoin, NFTs, Gaming coins..." {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Create My Pathway
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Your AI-Powered Beginner Pathway</CardTitle>
          <CardDescription>Here is your personalized roadmap to get started with crypto safely.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex justify-center items-center h-full min-h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {pathway && (
            <div className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-3 text-lg flex items-center gap-2"><Milestone className="text-primary"/> Your Beginner Crypto Pathway</h3>
                    <div className="p-4 bg-muted rounded-lg space-y-2">
                        <p className="text-sm"><span className="font-medium text-muted-foreground">Wallet Readiness:</span> {pathway.beginnerCryptoPathway.walletReadiness}</p>
                        <p className="text-sm"><span className="font-medium text-muted-foreground">Suggested Next Step:</span> {pathway.beginnerCryptoPathway.suggestedNextStep}</p>
                    </div>
                </div>

                 <div>
                    <h3 className="font-semibold mb-3 text-lg flex items-center gap-2"><BookOpen className="text-primary"/> Beginner Concepts to Learn This Week</h3>
                     <ul className="list-disc list-inside space-y-1 text-sm bg-muted p-4 rounded-lg">
                        {pathway.beginnerConcepts.map((concept, i) => <li key={i}>{concept}</li>)}
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">📈 Suggested Model Allocation</h3>
                    <p className="text-sm text-muted-foreground p-4 bg-muted rounded-lg">
                        {pathway.suggestedModelAllocation}
                    </p>
                </div>
                
                 <div>
                    <h3 className="font-semibold mb-3 text-lg flex items-center gap-2"><ShieldCheck className="text-primary"/> Safety Notice</h3>
                     <div className="flex items-start gap-3 p-3 bg-destructive/10 text-destructive dark:text-red-400 border-l-4 border-destructive rounded-r-md text-sm">
                        <p>{pathway.safetyNotice}</p>
                    </div>
                </div>

                <Separator />

                <div className="text-center space-y-3">
                    <p className="text-sm italic text-muted-foreground">"{pathway.motivationNote}"</p>
                    <p className="font-semibold text-sm">👉 Before investing, learn first. Knowledge is your best asset.</p>
                </div>
                
            </div>
          )}
          {!isLoading && !pathway && (
            <div className="text-center text-muted-foreground h-full min-h-[400px] flex items-center justify-center">
              <p>Your personalized pathway will appear here after you fill out the form.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
