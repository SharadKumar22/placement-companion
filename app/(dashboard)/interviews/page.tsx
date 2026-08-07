import InterviewHero from "@/components/interviews/InterviewHero";
import InterviewStats from "@/components/interviews/InterviewStats";
import InterviewHistory from "@/components/interviews/InterviewHistory";

export default function InterviewsPage() {
  return (
    <div className="space-y-6">
      <InterviewHero />

      <InterviewStats />

      <InterviewHistory />
    </div>
  );
}