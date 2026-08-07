import { Button } from "@/components/ui/button";

export default function InterviewHero() {
  return (
    <div className="rounded-2xl border bg-card p-8">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">
          Ready for your next interview?
        </h2>

        <p className="max-w-2xl text-muted-foreground">
          Practice technical interviews in a realistic environment,
          improve your confidence, and track your progress over time.
        </p>

        <Button>
          Start Mock Interview
        </Button>
      </div>
    </div>
  );
}