import { Briefcase } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed p-10 text-center">
      <Briefcase className="mx-auto h-10 w-10 text-muted-foreground" />

      <h3 className="mt-4 text-lg font-semibold">
        No Applications Yet
      </h3>

      <p className="mt-2 text-sm text-muted-foreground">
        Start applying to companies to see them here.
      </p>
    </div>
  );
}