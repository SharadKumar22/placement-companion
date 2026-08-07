type Project = {
    title: string;
    tech: string;
    description: string;
};

type ProjectItemProps = {
    project: Project;
};

export default function ProjectItem({
    project,
}: ProjectItemProps) {
    return (
        <div className="rounded-xl border p-4">
            <h3 className="font-semibold">
                {project.title}
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
                {project.tech}
            </p>

            <p className="mt-3 text-sm">
                {project.description}
            </p>
        </div>
    );
}