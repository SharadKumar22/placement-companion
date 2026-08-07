import { schedule } from "@/lib/mock/schedule";
import ScheduleDay from "./ScheduleDay";

export default function ScheduleTimeline() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="space-y-8">
        {schedule.map((day) => (
          <ScheduleDay
            key={day.id}
            day={day.day}
            events={day.events}
          />
        ))}
      </div>
    </div>
  );
}