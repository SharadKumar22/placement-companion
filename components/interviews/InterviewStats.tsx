import { interviewStats } from "@/lib/mock/interviews";
import InterviewStatCard from "./InterviewStatCard";

export default function InterviewStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {interviewStats.map((stat) => (
        <InterviewStatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
        />
      ))}
    </div>
  );
}