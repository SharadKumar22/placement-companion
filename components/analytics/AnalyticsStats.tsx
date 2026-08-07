import { analyticsStats } from "@/lib/mock/analytics";
import AnalyticsStatCard from "./AnalyticsStatCard";

export default function AnalyticsStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {analyticsStats.map((stat) => (
        <AnalyticsStatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
        />
      ))}
    </div>
  );
}