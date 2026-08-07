import { CircleUserRound } from "lucide-react";
import { currentUser } from "@/lib/mock/dashboard";

export default function SidebarFooter() {
  return (
    <div className="border-t p-4">
      <div className="flex items-center gap-3 rounded-xl border p-3">
        <CircleUserRound className="h-9 w-9" />

        <div>
          <p className="font-medium">
            {currentUser.name}
          </p>

          <p className="text-sm text-muted-foreground">
            {currentUser.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}