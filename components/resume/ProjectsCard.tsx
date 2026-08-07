import { projects } from "@/lib/mock/resume";
import ProjectItem from "./ProjectItem";

export default function ProjectsCard() {
    return (
        <div className="rounded-2xl border bg-card p-6">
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
        </div>
    );
}