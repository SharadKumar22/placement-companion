"use client";

import { Bell, CircleUserRound, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { pageTitles } from "@/lib/constants/pageTitles";
import NavbarIconButton from "./NavbarIconButton";
import SearchPopover from "./navbar/SearchPopover";
import NotificationPopover from "./navbar/NotificationPopover";
import ProfileMenu from "./navbar/ProfileMenu";
import MobileSidebar from "./sidebar/MobileSidebar";

export default function DashboardNavbar() {
  const pathname = usePathname();

  const title = pageTitles[pathname] ?? "Dashboard";

  return (
    <header className="flex h-20 items-center justify-between border-b bg-background px-4 py-3 lg:px-6 lg:py-4">
      {/* Left */}
      <div className="flex items-center gap-3">
        <MobileSidebar />

        <h1 className="flex-1 text-xl lg:text-2xl font-bold">
          {title}
        </h1>
      </div>

      {/* Right */}
      <div>
        <div className="flex items-center gap-2 lg:gap-3">

          <SearchPopover />

          <NotificationPopover />

          <ProfileMenu />

        </div>
      </div>
    </header>
  );
}