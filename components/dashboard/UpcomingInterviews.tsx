import InterviewCard from "./InterviewCard";
import { interviews } from "@/lib/mock/dashboard";

export default function UpcomingInterviews() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-semibold">
        Upcoming Interviews
      </h3>

      <div className="mt-4 space-y-4 ">
        {interviews.map((interview) => (
          <InterviewCard
            key={`${interview.company}-${interview.time}`}
            interview={interview}
          />
        ))}
      </div>
    </div>
  );
}