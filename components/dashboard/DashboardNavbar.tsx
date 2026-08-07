"use client";

import { Bell, CircleUserRound, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { pageTitles } from "@/lib/constants/pageTitles";
import NavbarIconButton from "./NavbarIconButton";

export default function DashboardNavbar() {
  const pathname = usePathname();

  const title = pageTitles[pathname] ?? "Dashboard";

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-4 py-3 lg:px-6 lg:py-4">
      {/* Left */}
      <h1 className="flex-1 text-xl lg:text-2xl font-bold">
        {title}
      </h1>

      {/* Right */}
      <div>
        <div className="flex items-center gap-2 lg:gap-3">

          <NavbarIconButton icon={Search} />

          <NavbarIconButton icon={Bell} />

          <NavbarIconButton icon={CircleUserRound} />

        </div>
      </div>
    </header>
  );
}