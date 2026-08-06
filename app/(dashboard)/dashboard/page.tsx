import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import { stats } from "@/lib/mock/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-6">

    {/* Welcome */}
    <WelcomeCard />

    {/* Stats */}
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
  {stats.map((stat) => (
    <StatsCard
      key={stat.title}
      stat={stat}
    />
  ))}
</div>

</div>
    </div>
  );
}