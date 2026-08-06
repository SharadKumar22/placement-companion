import {
    Home,
    FileText,
    Briefcase,
    Mic2,
    CalendarDays,
    BarChart3,
    Settings,
} from "lucide-react";

export const dashboardNavigation = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: Home,
    },
    {
        title: "Resume",
        href: "/resume",
        icon: FileText,
    },
    {
        title: "Applications",
        href: "/applications",
        icon: Briefcase,
    },
    {
        title: "Mock Interviews",
        href: "/interviews",
        icon: Mic2,
    },
    {
        title: "Schedule",
        href: "/schedule",
        icon: CalendarDays,
    },
    {
        title: "Analytics",
        href: "/analytics",
        icon: BarChart3,
    },
];

export const bottomNavigation = [
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
    },
];