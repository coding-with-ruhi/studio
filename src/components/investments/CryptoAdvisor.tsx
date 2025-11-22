"use client";

import { useState } from "react";
import { getCryptoPortfolioAnalysis } from "@/ai/flows/crypto-recommendations";
import type { CryptoPortfolioAnalysisOutput } from "@/ai/flows/crypto-recommendations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, BrainCircuit, BarChart, AlertTriangle, ShieldCheck, ShieldAlert, FlaskConical, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

// Mock Data for a connected wallet - in a real app, this would come from a wallet connector like RainbowKit or Wagmi
const mockWalletData = {
    walletAddress: "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B", // Vitalik Buterin's address for fun
    tokenBalances: [
        { symbol: "ETH", amount: 2.5, network: "Ethereum" },
        { symbol: "MATIC", amount: 500, network: "Polygon" },
        { symbol: "SHIB", amount: 5000000, network: "Ethereum" },
    ],
    tokenValuesINR: {
        "ETH": 290000,
        "MATIC": 50,
        "SHIB": 0.0015,
    },
    monthlyBudget: 2000, // Example monthly budget
    riskAppetite: "medium" as "low" | "medium" | "high",
};


export function CryptoAdvisor() {
  const [analysis, setAnalysis] = useState<CryptoPortfolioAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  async function handleAnalyze() {
    setIsLoading(true);
    setAnalysis(null);

    try {
        const result = await getCryptoPortfolioAnalysis(mockWalletData);
        if (!result || !result.portfolioOverview) {
          throw new Error("The AI model returned an invalid response.");
        }
        setAnalysis(result);
    } catch (error) {
        console.error("Error getting crypto analysis:", error);
        toast({
            title: "Error",
            description: "Failed to get analysis. The AI model might be unavailable. Please try again later.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  }

  const totalPortfolioValue = analysis 
    ? analysis.portfolioOverview.reduce((acc, asset) => acc + asset.valueINR, 0) 
    : mockWalletData.tokenBalances.reduce((acc, token) => acc + token.amount * (mockWalletData.tokenValuesINR[token.symbol as keyof typeof mockWalletData.tokenValuesINR] || 0), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary w-5 h-5"/>
            AI Crypto Analyst
          </CardTitle>
          <CardDescription>
            Connect your wallet to get a personalized analysis of your crypto holdings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Card className="bg-muted/50">
                <CardContent className="p-4 space-y-2">
                    <p className="text-sm font-medium">Connected Wallet</p>
                    <p className="text-xs text-muted-foreground truncate">{mockWalletData.walletAddress}</p>
                    <p className="text-xl font-bold">₹{totalPortfolioValue.toLocaleString('en-IN', {maximumFractionDigits: 0})}</p>
                </CardContent>
            </Card>
            <Button onClick={handleAnalyze} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Your Wallet...
                  </>
                ) : (
                  "Analyze My Wallet"
                )}
            </Button>
        </CardContent>
      </Card>
      
      <Card className="lg:col-span-2">
        <CardHeader>
            <CardTitle>Your AI-Powered Analysis</CardTitle>
            <CardDescription>Here's a breakdown of your portfolio and personalized recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading && (
                <div className="flex justify-center items-center h-full min-h-[300px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
            {analysis && (
                <div className="space-y-8">
                    {/* Portfolio Overview */}
                    <div>
                        <h3 className="font-semibold mb-3 text-lg text-primary">🔥 Portfolio Overview</h3>
                        <div className="space-y-3">
                            {analysis.portfolioOverview.map(asset => (
                                <div key={asset.symbol} className="flex justify-between items-center text-sm p-3 bg-muted rounded-lg">
                                    <span className="font-bold text-base">{asset.symbol}</span>
                                    <div className="text-right">
                                        <p className="font-medium">₹{asset.valueINR.toLocaleString('en-IN', {maximumFractionDigits: 2})}</p>
                                        <p className="text-xs text-muted-foreground">{asset.percentage.toFixed(1)}% of portfolio</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Insights */}
                    <div>
                        <h3 className="font-semibold mb-3 text-lg text-primary">🧩 Insights</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-center text-sm">
                            <div className="p-3 bg-muted rounded-md">
                                <p className="text-xs text-muted-foreground">Risk Level</p>
                                <p className="font-bold">{analysis.insights.riskLevel}</p>
                            </div>
                            <div className="p-3 bg-muted rounded-md">
                                <p className="text-xs text-muted-foreground">Strength</p>
                                <p className="font-bold">{analysis.insights.strength}</p>
                            </div>
                             <div className="p-3 bg-muted rounded-md">
                                <p className="text-xs text-muted-foreground">Weakness</p>
                                <p className="font-bold">{analysis.insights.weakness}</p>
                            </div>
                        </div>
                    </div>

                    {/* Safety Check */}
                    <div>
                        <h3 className="font-semibold mb-3 text-lg text-primary">🛡️ Safety Check</h3>
                        {analysis.safetyCheck.isSafe ? (
                             <div className="flex items-center gap-3 p-3 bg-green-500/10 text-green-700 dark:text-green-400 border-l-4 border-green-500 rounded-r-md">
                                <ShieldCheck className="h-6 w-6"/>
                                <p className="font-medium text-sm">Everything looks safe and well-diversified. 👍</p>
                            </div>
                        ) : (
                             <div className="p-3 bg-destructive/10 border-l-4 border-destructive rounded-r-md">
                                <div className="flex items-start gap-3">
                                     <ShieldAlert className="h-5 w-5 text-destructive mt-1"/>
                                     <div>
                                         <h4 className="font-semibold text-destructive">Potential Risks Detected</h4>
                                         <ul className="text-sm text-destructive/80 list-disc list-inside mt-1">
                                            {analysis.safetyCheck.warnings.map((warning, i) => <li key={i}>{warning}</li>)}
                                         </ul>
                                     </div>
                                </div>
                            </div>
                        )}
                    </div>
                     
                    {/* Recommended Moves */}
                    <div>
                        <h3 className="font-semibold mb-3 text-lg text-primary">💡 Recommended Moves</h3>
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-medium text-sm mb-2">Future Investments</h4>
                                <ul className="space-y-2 text-sm">
                                {analysis.recommendedMoves.recommendations.map(rec => (
                                    <li key={rec.asset} className="flex items-start gap-3">
                                        <div className="p-1.5 bg-primary/10 rounded-full mt-0.5"><FlaskConical className="w-4 h-4 text-primary" /></div>
                                        <div>
                                            <p className="font-bold">{rec.asset}</p>
                                            <p className="text-xs text-muted-foreground">{rec.reason}</p>
                                        </div>
                                    </li>
                                ))}
                                </ul>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="text-xs text-muted-foreground">Suggested Monthly SIP</p>
                                    <p className="text-lg font-bold">₹{analysis.recommendedMoves.suggestedSIP}</p>
                                </div>
                                <div className="p-3 bg-muted rounded-lg">
                                    <p className="text-xs text-muted-foreground">Strategy</p>
                                    <p className="text-lg font-bold">{analysis.recommendedMoves.strategy}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Learning Tip */}
                     <div>
                        <h3 className="font-semibold mb-3 text-lg text-primary">🎓 Learning Tip</h3>
                         <div className="flex items-start gap-3 p-4 bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded-lg">
                            <BookOpen className="h-5 w-5 flex-shrink-0 mt-0.5"/>
                            <div className="text-sm">
                                <p className="font-bold">{analysis.learningTip.concept}</p>
                                <p>{analysis.learningTip.explanation}</p>
                            </div>
                         </div>
                    </div>

                    <p className="text-center text-xs text-muted-foreground pt-4">
                        👉 Only invest what you can afford to lose. Crypto grows best with patience, discipline, and learning.
                    </p>
                </div>
            )}
            {!isLoading && !analysis && (
                <div className="text-center text-muted-foreground h-full min-h-[300px] flex items-center justify-center">
                    <p>Your portfolio analysis will appear here. Click "Analyze My Wallet" to start.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
