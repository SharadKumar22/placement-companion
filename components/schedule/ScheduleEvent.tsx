type ScheduleEventProps = {
  title: string;
  time: string;
};

export default function ScheduleEvent({
  title,
  time,
}: ScheduleEventProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-4">
      <div>
        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {time}
        </p>
      </div>
    </div>
  );
}