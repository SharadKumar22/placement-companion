type InterviewStatCardProps = {
  title: string;
  value: string | number;
};

export default function InterviewStatCard({
  title,
  value,
}: InterviewStatCardProps) {
  return (
    <div className="rounded-xl border p-6">
      <p className="text-sm text-muted-foreground">
        {title}
      </p>

      <h3 className="mt-2 text-3xl font-bold">
        {value}
      </h3>
    </div>
  );
}