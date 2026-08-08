import { projects } from "@/lib/mock/resume";
import ProjectItem from "./ProjectItem";
import PageCard from "@/components/ui/PageCard";

export default function ProjectsCard() {
    return (
        <PageCard>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                    Projects
                </h2>

                <button className="text-sm font-medium text-primary hover:underline">
                    Edit
                </button>
            </div>

            <div className="mt-6 space-y-4">
                {projects.map((project) => (
                    <ProjectItem
                        key={project.title}
                        project={project}
                    />
                ))}
            </div>
        </PageCard>
    );
}