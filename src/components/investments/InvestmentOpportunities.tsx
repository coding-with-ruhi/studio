"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, Sparkles, TrendingUp, Landmark, BarChart } from "lucide-react";

const opportunities = [
  {
    name: "Nifty 50 Index Fund",
    description: "Track India's top 50 companies with minimal risk. Perfect for long-term student investors.",
    minSip: 100,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "10-12% annually",
    category: "Index Fund",
    icon: TrendingUp,
  },
  {
    name: "HDFC Balanced Advantage Fund",
    description: "Diversified fund balancing equity and debt for stable returns.",
    minSip: 500,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "9-11% annually",
    category: "Large Cap",
    icon: Landmark,
  },
  {
    name: "SBI Small Cap Fund",
    description: "Growth-focused fund investing in emerging companies.",
    minSip: 250,
    risk: "Medium Risk",
    riskVariant: "secondary",
    returns: "12-15% annually",
    category: "Mid Cap",
    icon: BarChart,
  },
];

export function InvestmentOpportunities() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold font-headline">Investment Opportunities</h2>
      </div>
      <p className="text-muted-foreground">
        Curated micro-investment options for Indian students - Start with as little as ₹100
      </p>

      <Card className="bg-card/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">CFO Recommendations</h3>
              <p className="text-sm text-muted-foreground">
                These investment options are carefully selected based on low-risk profiles suitable for students. All recommendations focus on long-term growth with minimal entry barriers.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {opportunities.map((opp) => (
          <Card key={opp.name} className="flex flex-col">
            <CardContent className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-muted rounded-full">
                  <opp.icon className="w-6 h-6 text-muted-foreground" />
                </div>
                <Badge variant="outline">{opp.category}</Badge>
              </div>
              <h4 className="text-lg font-bold mb-2">{opp.name}</h4>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">{opp.description}</p>
              
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Min. SIP Amount</p>
                  <p className="text-lg font-semibold text-primary">₹{opp.minSip}</p>
                </div>
                <Badge variant={opp.riskVariant as any}>{opp.risk}</Badge>
              </div>

              <div className="bg-muted/50 p-3 rounded-lg mb-6">
                <p className="text-xs text-muted-foreground">Expected Returns</p>
                <p className="font-semibold flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {opp.returns}
                </p>
              </div>

              <Button variant="outline" className="w-full mt-auto">Learn More</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
