"use client";

import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function NotificationPopover() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:bg-muted"
          />
        }
      >
        <Bell className="h-5 w-5" />
      </PopoverTrigger>

      <PopoverContent align="end" className="w-80">
        <div className="space-y-1">
          <h3 className="font-semibold">
            Notifications
          </h3>

          <p className="text-sm text-muted-foreground">
            You don't have any new notifications.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}