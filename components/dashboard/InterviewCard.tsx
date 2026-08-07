type Interview = {
  company: string;
  role: string;
  date: string;
  time: string;
};

type InterviewCardProps = {
  interview: Interview;
};

export default function InterviewCard({
  interview,
}: InterviewCardProps) {
  return (
    <div className="rounded-xl border p-4">
      <h4 className="font-medium">
        {interview.company}
      </h4>

      <p className="text-sm text-muted-foreground">
        {interview.role}
      </p>

      <div className="mt-4 flex justify-between text-sm">
        <span>{interview.date}</span>

        <span>{interview.time}</span>
      </div>
    </div>
  );
}