import { skillsProgress } from "@/lib/mock/analytics";
import SkillProgressItem from "./SkillProgressItem";
import PageCard from "@/components/ui/PageCard";

export default function SkillProgress() {
  return (
    <PageCard>
      <h2 className="text-lg font-semibold">
        Skills Progress
      </h2>

      <div className="mt-6 space-y-6">
        {skillsProgress.map((skill) => (
          <SkillProgressItem
            key={skill.skill}
            skill={skill.skill}
            progress={skill.progress}
          />
        ))}
      </div>
    </PageCard>
  );
}