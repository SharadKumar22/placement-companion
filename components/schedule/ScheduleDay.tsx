import ScheduleEvent from "./ScheduleEvent";

type Event = {
  id: number;
  title: string;
  time: string;
};

type ScheduleDayProps = {
  day: string;
  events: Event[];
};

export default function ScheduleDay({
  day,
  events,
}: ScheduleDayProps) {
  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">
        {day}
      </h2>

      <div className="space-y-3">
        {events.map((event) => (
          <ScheduleEvent
            key={event.id}
            title={event.title}
            time={event.time}
          />
        ))}
      </div>
    </div>
  );
}