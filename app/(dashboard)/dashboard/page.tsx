import WelcomeCard from "@/components/dashboard/WelcomeCard";
import StatsCard from "@/components/dashboard/StatsCard";
import { stats } from "@/lib/mock/dashboard";
import UpcomingInterviews from "@/components/dashboard/UpcomingInterviews";
import ProgressCard from "@/components/dashboard/ProgressCard";
import RecentActivity from "@/components/dashboard/RecentActivity";
import QuickActions from "@/components/dashboard/QuickActions";
import ResumeStatus from "@/components/dashboard/ResumeStatus";

export default function DashboardPage() {
    return (
        <div className="space-y-6">

            {/* Welcome */}
            <WelcomeCard />

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatsCard
                        key={stat.title}
                        stat={stat}
                    />
                ))}
            </div>

            {/* Main Dashboard Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

                {/* Left Section */}
                <div className="xl:col-span-8 space-y-6">
                    <ProgressCard />

                    <RecentActivity />
                </div>

                {/* Right Section */}
                <div className="xl:col-span-4 space-y-6">
                    <UpcomingInterviews />

                    <ResumeStatus />

                    <QuickActions />
                </div>

            </div>

        </div>
    );
}