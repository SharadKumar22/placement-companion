import { interviewHistory } from "@/lib/mock/interviews";
import InterviewHistoryItem from "./InterviewHistoryItem";

export default function InterviewHistory() {
    return (
        <div className="rounded-2xl border bg-card p-6">
            <h2 className="text-lg font-semibold">
                Recent Interviews
            </h2>

            <div className="mt-6 space-y-4">
                {interviewHistory.map((interview) => (
                    <InterviewHistoryItem
                        key={interview.id}
                        company={interview.company}
                        role={interview.role}
                        score={interview.score}
                        date={interview.date}
                    />
                ))}
            </div>
        </div>
    );
}