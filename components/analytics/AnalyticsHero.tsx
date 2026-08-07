import { BarChart3 } from "lucide-react";

export default function AnalyticsHero() {
  return (
    <div className="rounded-2xl border bg-card p-8">
      <div className="flex items-start gap-4">
        <div className="rounded-xl border p-3">
          <BarChart3 className="h-6 w-6" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Track your progress
          </h2>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Monitor your applications, interview performance, and
            preparation journey with insights that help you improve.
          </p>
        </div>
      </div>
    </div>
  );
}