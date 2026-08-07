import ResumeOverview from "@/components/resume/ResumeOverview";
import UploadResume from "@/components/resume/UploadResume";
import SkillsCard from "@/components/resume/SkillsCard";
import ProjectsCard from "@/components/resume/ProjectsCard";
import SuggestionsCard from "@/components/resume/Suggestionscard";

export default function ResumePage() {
  return (
    <div className="space-y-6">

      {/* Top Row */}
      <div className="grid gap-6 lg:grid-cols-2">

        <ResumeOverview />

        <UploadResume />

      </div>

      <SkillsCard />

      <ProjectsCard />

      <SuggestionsCard />

    </div>
  );
}