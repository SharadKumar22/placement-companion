import {
    Briefcase,
    CalendarDays,
    Clock3,
    FileText,
    Mic,
    Calendar,
} from "lucide-react";

export const stats = [
    {
        title: "Applications",
        value: "12",
        icon: Briefcase,
        change: "+3 this week",
    },
    {
        title: "Interviews",
        value: "3",
        icon: CalendarDays,
        change: "1 tomorrow",
    },
    {
        title: "Practice Hours",
        value: "41h",
        icon: Clock3,
        change: "+6h this week",
    },
    {
        title: "Resume Score",
        value: "82%",
        icon: FileText,
        change: "+4%",
    },
];

export const interviews = [
    {
        company: "Google",
        role: "SDE Intern",
        date: "Tomorrow",
        time: "10:30 AM",
    },
    {
        company: "Microsoft",
        role: "Software Engineer",
        date: "Friday",
        time: "2:00 PM",
    },
];

export const activities = [
  {
    title: "Resume updated",
    time: "2 hours ago",
  },
  {
    title: "Completed Mock Interview",
    time: "Yesterday",
  },
  {
    title: "Applied to Google",
    time: "3 days ago",
  },
];

export const resume = {
    score: 82,
    status: "Good",
    lastUpdated: "2 hours ago",
};

export const quickActions = [
  {
    title: "Upload Resume",
    icon: FileText,
  },
  {
    title: "Start Mock",
    icon: Mic,
  },
  {
    title: "Browse Companies",
    icon: Briefcase,
  },
  {
    title: "View Schedule",
    icon: Calendar,
  },
];

export const currentUser = {
  name: "Guest User",
  subtitle: "Placement Candidate",
};