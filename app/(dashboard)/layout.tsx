import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/sidebar/Sidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-muted/30">
            <div className="flex h-screen">
                <Sidebar />

                <main className="flex flex-1 flex-col overflow-hidden">
                    <DashboardNavbar />

                    <div className="flex-1 overflow-y-auto p-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}