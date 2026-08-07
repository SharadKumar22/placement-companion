import { applications } from "@/lib/mock/applications";
import type { Application } from "@/types/application";
import StatusBadge from "./StatusBadge";

type ApplicationRowProps = {
  application: Application;
};

export default function ApplicationRow({
  application,
}: ApplicationRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-4">
      <div>
        <h3 className="font-semibold">
          {application.company}
        </h3>

        <p className="text-sm text-muted-foreground">
          {application.role}
        </p>

        <p className="mt-2 text-xs text-muted-foreground">
          Applied on {application.appliedOn}
        </p>
      </div>

      <StatusBadge status={application.status} />
    </div>
  );
}