import { schedule } from "@/lib/mock/schedule";
import ScheduleDay from "./ScheduleDay";
import PageCard from "@/components/ui/PageCard";

export default function ScheduleTimeline() {
  return (
    <PageCard>
      <div className="space-y-8">
        {schedule.map((day) => (
          <ScheduleDay
            key={day.id}
            day={day.day}
            events={day.events}
          />
        ))}
      </div>
    </PageCard>
  );
}