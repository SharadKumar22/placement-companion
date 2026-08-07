type InterviewHistoryItemProps = {
    company: string;
    role: string;
    score: number;
    date: string;
};

export default function InterviewHistoryItem({
    company,
    role,
    score,
    date,
}: InterviewHistoryItemProps) {
    return (
        <div className="flex items-center justify-between rounded-xl border p-4">
            <div>
                <h3 className="font-semibold">
                    {company}
                </h3>

                <p className="text-sm text-muted-foreground">
                    {role}
                </p>

                <p className="mt-2 text-xs text-muted-foreground">
                    {date}
                </p>
            </div>

            <div className="text-right">
                <p className="text-2xl font-bold">
                    {score}%
                </p>

                <p className="text-xs text-muted-foreground">
                    Score
                </p>
            </div>
        </div>
    );
}