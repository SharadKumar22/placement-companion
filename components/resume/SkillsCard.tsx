import { skills } from "@/lib/mock/resume";
import PageCard from "@/components/ui/PageCard";

export default function SkillsCard() {
    return (
        <PageCard>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                    Skills
                </h2>

                <button className="text-sm font-medium text-primary hover:underline">
                    Edit
                </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full border px-4 py-2 text-sm"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </PageCard>
    );
}