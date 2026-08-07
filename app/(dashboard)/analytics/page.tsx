import AnalyticsHero from "@/components/analytics/AnalyticsHero";
import AnalyticsStats from "@/components/analytics/AnalyticsStats";
import AnalyticsChart from "@/components/analytics/AnalyticsChart";
import SkillProgress from "@/components/analytics/SkillProgress";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <AnalyticsHero />

      <AnalyticsStats />

      <AnalyticsChart />

      <SkillProgress />
    </div>
  );
}