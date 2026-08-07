import { CalendarDays } from "lucide-react";

export default function ScheduleHero() {
  return (
    <div className="rounded-2xl border bg-card p-8">
      <div className="flex items-start gap-4">
        <div className="rounded-xl border p-3">
          <CalendarDays className="h-6 w-6" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Stay on top of your schedule
          </h2>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Keep track of upcoming interviews, online assessments,
            resume reviews, and preparation sessions in one place.
          </p>
        </div>
      </div>
    </div>
  );
}