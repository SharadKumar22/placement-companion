import ApplicationsTable from "@/components/applications/ApplicationsTable";
import SearchBar from "@/components/applications/SearchBar";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <SearchBar />

      <ApplicationsTable />
    </div>
  );
}