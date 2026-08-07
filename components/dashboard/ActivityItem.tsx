type Activity = {
    title: string;
    time: string;
};

type ActivityItemProps = {
    activity: Activity;
};

export default function ActivityItem({
    activity,
}: ActivityItemProps) {
    return (
        <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
                <p className="font-medium">
                    {activity.title}
                </p>

                <p className="text-sm text-muted-foreground">
                    {activity.time}
                </p>
            </div>

            <div className="h-2 w-2 rounded-full bg-green-500" />
        </div>
    );
}