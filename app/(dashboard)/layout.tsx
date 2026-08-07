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

                {/* Sidebar */}
                <div className="hidden lg:block">
                    <Sidebar />
                </div>

                {/* Main Content */}
                <main className="flex flex-1 flex-col overflow-hidden">
                    <DashboardNavbar />

                    <div className="flex-1 overflow-y-auto p-4 lg:p-6">
                        {children}
                    </div>
                </main>

            </div>
        </div>
    );
}