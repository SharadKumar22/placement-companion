import { quickActions } from "@/lib/mock/dashboard";
import QuickActionButton from "./QuickActionButton";

export default function QuickActions() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-semibold">
        Quick Actions
      </h3>

      <div className="mt-4 grid gap-3">
        {quickActions.map((action) => (
          <QuickActionButton
            key={action.title}
            action={action}
          />
        ))}
      </div>
    </div>
  );
}