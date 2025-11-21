import { AppLayout } from "@/components/layout/AppLayout";
import { InvestmentAdvisor } from "@/components/investments/InvestmentAdvisor";

export default function InvestmentsPage() {
  return (
    <AppLayout>
      <div className="space-y-4">
        <div>
            <h1 className="text-2xl font-bold font-headline">Investment Hub</h1>
            <p className="text-muted-foreground">Your personal CFO for smart micro-investing.</p>
        </div>
        <InvestmentAdvisor />
      </div>
    </AppLayout>
  );
}
