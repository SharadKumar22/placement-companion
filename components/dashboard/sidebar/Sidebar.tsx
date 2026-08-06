"use client";

import SidebarFooter from "./SidebarFooter";
import SidebarHeader from "./SidebarHeader";
import SidebarNav from "./SidebarNav";

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r bg-card lg:flex">
      <div className="flex w-full flex-col">
        <SidebarHeader />

        <SidebarNav />

        <SidebarFooter />
      </div>
    </aside>
  );
}