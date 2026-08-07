import ActivityItem from "./ActivityItem";
import { activities } from "@/lib/mock/dashboard";

export default function RecentActivity() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-semibold">
        Recent Activity
      </h3>

      <div className="mt-4 space-y-4">
        {activities.map((activity) => (
          <ActivityItem
            key={activity.title}
            activity={activity}
          />
        ))}
      </div>
    </div>
  );
}