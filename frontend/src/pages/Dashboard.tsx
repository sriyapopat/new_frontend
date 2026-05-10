import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { FraudTrendsChart } from "@/components/dashboard/FraudTrendsChart";
import { RiskCategoryDonut } from "@/components/dashboard/RiskCategoryDonut";
import { VendorRiskBar } from "@/components/dashboard/VendorRiskBar";
import { RiskHeatmap } from "@/components/dashboard/RiskHeatmap";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { VendorRanking } from "@/components/dashboard/VendorRanking";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { TransactionDrawer } from "@/components/dashboard/TransactionDrawer";
import type { Transaction } from "@/services/mockData";

export default function DashboardPage() {
  const [activeTx, setActiveTx] = useState<Transaction | null>(null);

  return (
    <AppLayout>
      <div className="space-y-6" data-testid="dashboard-root">
        <HeroSection />

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <FraudTrendsChart />
          </div>
          <div className="min-w-0">
            <RiskCategoryDonut />
          </div>
        </div>

        {/* Mid row: vendor bar + alerts feed */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <VendorRiskBar />
          </div>
          <div className="min-w-0">
            <AlertsFeed />
          </div>
        </div>

        {/* Heatmap + vendor ranking */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <RiskHeatmap />
          </div>
          <div className="min-w-0">
            <VendorRanking />
          </div>
        </div>

        {/* Transactions */}
        <TransactionsTable onSelect={(tx) => setActiveTx(tx)} />
      </div>

      <TransactionDrawer
        transaction={activeTx}
        open={!!activeTx}
        onClose={() => setActiveTx(null)}
      />
    </AppLayout>
  );
}
