import { Progress } from "@/components/ui/progress";

export default function ProgressCard() {
    return (
        <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">
                Today's Progress
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
                Keep your placement preparation going.
            </p>

            <Progress
                value={68}
                className="mt-6"
            />

            <div className="mt-3 flex justify-between text-sm text-muted-foreground">
                <span>68%</span>

                <span>Goal: 100%</span>
            </div>
        </div>
    );
}