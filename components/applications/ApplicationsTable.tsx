import { applications } from "@/lib/mock/applications";
import ApplicationRow from "./ApplicationRow";

export default function ApplicationsTable() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="space-y-4">
        {applications.map((application) => (
          <ApplicationRow
            key={application.id}
            application={application}
          />
        ))}
      </div>
    </div>
  );
}