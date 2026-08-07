import ScheduleHero from "@/components/schedule/ScheduleHero";
import ScheduleTimeline from "@/components/schedule/ScheduleTimeline";

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <ScheduleHero />

      <ScheduleTimeline />
    </div>
  );
}