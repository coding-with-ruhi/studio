"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, Sparkles, TrendingUp, Landmark, BarChart, Building } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const allOpportunities = [
  {
    name: "ICICI Prudential Nifty Next 50",
    description: "Index fund tracking the next 50 largest companies after Nifty 50.",
    minSip: 100,
    risk: "Medium Risk",
    riskVariant: "secondary",
    returns: "11-14% annually",
    category: "Index Fund",
    icon: TrendingUp,
  },
  {
    name: "Axis Bluechip Fund",
    description: "Invest in established large-cap companies with proven track records.",
    minSip: 500,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "10-13% annually",
    category: "Large Cap",
    icon: Building,
  },
  {
    name: "Kotak Emerging Equity Fund",
    description: "Focus on mid and small-cap stocks with high growth potential.",
    minSip: 300,
    risk: "Medium Risk",
    riskVariant: "secondary",
    returns: "13-16% annually",
    category: "Mid Cap",
    icon: BarChart,
  },
  {
    name: "Parag Parikh Flexi Cap Fund",
    description: "A diversified fund that invests across market caps and geographies.",
    minSip: 1000,
    risk: "Medium Risk",
    riskVariant: "secondary",
    returns: "14-18% annually",
    category: "Flexi Cap",
    icon: Landmark,
  },
   {
    name: "Nippon India Small Cap Fund",
    description: "High growth potential by investing in a portfolio of small-cap companies.",
    minSip: 100,
    risk: "High Risk",
    riskVariant: "destructive",
    returns: "18-22% annually",
    category: "Small Cap",
    icon: ArrowUp,
  },
  {
    name: "UTI Nifty 50 Index Fund",
    description: "Track India's top 50 companies with minimal risk. Perfect for long-term student investors.",
    minSip: 100,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "10-12% annually",
    category: "Index Fund",
    icon: TrendingUp,
  },
];

export function InvestmentOpportunities() {
  const [riskFilter, setRiskFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredOpportunities = allOpportunities.filter(opp => {
    const riskMatch = riskFilter === 'all' || opp.risk.toLowerCase().replace(' ', '-') === riskFilter;
    const typeMatch = typeFilter === 'all' || opp.category.toLowerCase().replace(' ', '-') === typeFilter;
    return riskMatch && typeMatch;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          Explore Opportunities
        </h2>
        <p className="text-muted-foreground">
          Curated micro-investment options for Indian students. Start with as little as ₹100.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={riskFilter} onValueChange={setRiskFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by risk" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk Levels</SelectItem>
            <SelectItem value="low-risk">Low Risk</SelectItem>
            <SelectItem value="medium-risk">Medium Risk</SelectItem>
            <SelectItem value="high-risk">High Risk</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="index-fund">Index Fund</SelectItem>
            <SelectItem value="large-cap">Large Cap</SelectItem>
            <SelectItem value="mid-cap">Mid Cap</SelectItem>
            <SelectItem value="small-cap">Small Cap</SelectItem>
            <SelectItem value="flexi-cap">Flexi Cap</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredOpportunities.map((opp) => (
          <Card key={opp.name} className="flex flex-col bg-card/50 hover:bg-card/70 transition-colors duration-200">
            <CardContent className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-muted rounded-full">
                  <opp.icon className="w-6 h-6 text-muted-foreground" />
                </div>
                <Badge variant="outline">{opp.category}</Badge>
              </div>
              <h4 className="text-lg font-bold mb-2">{opp.name}</h4>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">{opp.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                 <div>
                  <p className="text-xs text-muted-foreground">Min. SIP Amount</p>
                  <p className="text-lg font-semibold text-primary">₹{opp.minSip}</p>
                </div>
                 <div className="text-right">
                    <p className="text-xs text-muted-foreground">Risk Level</p>
                    <Badge variant={opp.riskVariant as any}>{opp.risk}</Badge>
                 </div>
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
         {filteredOpportunities.length === 0 && (
          <div className="text-center text-muted-foreground md:col-span-2 lg:col-span-3 py-12">
            <p>No opportunities match your selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
