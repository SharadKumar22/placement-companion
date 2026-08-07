type AnalyticsStatCardProps = {
  title: string;
  value: number | string;
};

export default function AnalyticsStatCard({
  title,
  value,
}: AnalyticsStatCardProps) {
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