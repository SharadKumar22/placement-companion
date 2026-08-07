import { BarChart3 } from "lucide-react";

export default function AnalyticsChart() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="text-lg font-semibold">
        Weekly Activity
      </h2>

      <div className="mt-8 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed">
        <BarChart3 className="h-12 w-12 text-muted-foreground" />

        <p className="mt-4 font-medium">
          Activity chart coming soon
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          This chart will be available after backend integration.
        </p>
      </div>
    </div>
  );
}