import { LucideIcon } from "lucide-react";

type Stats = {
  title: string;
  value: string;
  icon: LucideIcon;
  change: string;
};

type StatsCardProps = {
  stat: Stats;
};

export default function StatsCard({ stat }: StatsCardProps) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {stat.title}
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            {stat.change}
          </p>
        </div>

        <div className="rounded-xl border p-3">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}