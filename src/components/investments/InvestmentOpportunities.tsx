"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, Sparkles, TrendingUp, Landmark, BarChart, Building, Plus } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFinance } from "@/hooks/useFinance";
import { useToast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/utils";

const allOpportunities = [
  {
    name: "UTI Nifty 50 Index Fund",
    description: "Track India's top 50 companies with minimal risk. Perfect for long-term student investors.",
    minSip: 100,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "10-12% annually",
    category: "Index Fund",
    type: "mf",
    icon: TrendingUp,
  },
  {
    name: "Parag Parikh Flexi Cap Fund",
    description: "A diversified fund that invests across market caps and geographies.",
    minSip: 1000,
    risk: "Medium Risk",
    riskVariant: "secondary",
    returns: "14-18% annually",
    category: "Flexi Cap",
    type: "mf",
    icon: Landmark,
  },
  {
    name: "Reliance Industries",
    description: "One of India's largest conglomerates with strong growth in energy and digital services.",
    minSip: 2500,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "12-15% annually",
    category: "Bluechip Stock",
    type: "stock",
    icon: Building,
  },
  {
    name: "Nippon India Small Cap Fund",
    description: "High growth potential by investing in a portfolio of small-cap companies.",
    minSip: 100,
    risk: "High Risk",
    riskVariant: "destructive",
    returns: "18-22% annually",
    category: "Small Cap",
    type: "mf",
    icon: ArrowUp,
  },
  {
    name: "Axis Bluechip Fund",
    description: "Invest in established large-cap companies with proven track records.",
    minSip: 500,
    risk: "Low Risk",
    riskVariant: "default",
    returns: "10-13% annually",
    category: "Large Cap",
    type: "mf",
    icon: Landmark,
  },
  {
    name: "Bitcoin (Micro)",
    description: "Highly volatile digital asset. Great for learning crypto dynamics with small amounts.",
    minSip: 500,
    risk: "High Risk",
    riskVariant: "destructive",
    returns: "30-50% potential",
    category: "Crypto",
    type: "crypto",
    icon: BarChart,
  },
];

export function InvestmentOpportunities() {
  const [riskFilter, setRiskFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const { addInvestment } = useFinance();
  const { toast } = useToast();

  const filteredOpportunities = allOpportunities.filter(opp => {
    const riskMatch = riskFilter === 'all' || opp.risk.toLowerCase().replace(' ', '-') === riskFilter;
    const typeMatch = typeFilter === 'all' || opp.type === typeFilter;
    return riskMatch && typeMatch;
  });

  const handleInvest = (opportunity: typeof allOpportunities[0]) => {
    addInvestment({
      name: opportunity.name,
      value: opportunity.minSip,
      gain: 0,
      type: opportunity.type as any,
    });
    
    toast({
      title: "Investment Successful",
      description: `You have invested ${formatCurrency(opportunity.minSip)} in ${opportunity.name}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          Explore Opportunities
        </h2>
        <p className="text-muted-foreground font-body">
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
            <SelectItem value="stock">Stocks</SelectItem>
            <SelectItem value="mf">Mutual Funds</SelectItem>
            <SelectItem value="crypto">Crypto</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredOpportunities.map((opp) => (
          <Card key={opp.name} className="flex flex-col bg-card/40 border-muted hover:border-primary/50 transition-all duration-300 group">
            <CardContent className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:scale-110 transition-transform">
                  <opp.icon className="w-6 h-6 text-primary" />
                </div>
                <Badge variant="secondary" className="text-[10px] uppercase">{opp.category}</Badge>
              </div>
              <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{opp.name}</h4>
              <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-2">{opp.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div>
                  <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-tight">Min. Entry</p>
                  <p className="text-lg font-bold text-foreground font-body">{formatCurrency(opp.minSip)}</p>
                </div>
                 <div className="text-right">
                    <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-tight">Risk Level</p>
                    <Badge variant={opp.riskVariant as any} className="mt-1 shadow-none">{opp.risk}</Badge>
                 </div>
              </div>

              <div className="bg-muted/40 p-3 rounded-xl mb-6 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Est. Returns</p>
                <div className="font-bold text-sm flex items-center gap-1 text-green-600 dark:text-green-400">
                  <TrendingUp className="w-3 h-3" />
                  {opp.returns}
                </div>
              </div>

              <Button 
                onClick={() => handleInvest(opp)} 
                className="w-full font-bold shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all"
              >
                <Plus className="mr-2 h-4 w-4" /> Invest Now
              </Button>
            </CardContent>
          </Card>
        ))}
         {filteredOpportunities.length === 0 && (
          <div className="text-center text-muted-foreground md:col-span-2 lg:col-span-3 py-20 bg-muted/20 rounded-xl border border-dashed">
            <p>No opportunities match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
