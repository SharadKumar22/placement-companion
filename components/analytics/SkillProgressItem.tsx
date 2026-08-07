type SkillProgressItemProps = {
  skill: string;
  progress: number;
};

export default function SkillProgressItem({
  skill,
  progress,
}: SkillProgressItemProps) {
  return (
    <div>
      <div className="mb-2 flex justify-between">
        <span className="font-medium">
          {skill}
        </span>

        <span className="text-sm text-muted-foreground">
          {progress}%
        </span>
      </div>

      <div className="h-2 rounded-full bg-muted">
        <div
          className="h-2 rounded-full bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}