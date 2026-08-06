import { dashboardNavigation } from "@/lib/constants/navigation";
import SidebarItem from "./SidebarItem";

export default function SidebarNav() {
    return (
        <nav className="flex-1 space-y-1 p-4">
            <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Main
            </p>
            {dashboardNavigation.map((item) => (
                <SidebarItem
                    key={item.href}
                    title={item.title}
                    href={item.href}
                    icon={item.icon}
                />
            ))}
        </nav>
    );
}