import { applications } from "@/lib/mock/applications";
import ApplicationRow from "./ApplicationRow";
import PageCard from "@/components/ui/PageCard";

export default function ApplicationsTable() {
  return (
    <PageCard>
      <div className="space-y-4">
        {applications.map((application) => (
          <ApplicationRow
            key={application.id}
            application={application}
          />
        ))}
      </div>
    </PageCard>
  );
}