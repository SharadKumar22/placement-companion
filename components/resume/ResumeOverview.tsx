import { resumeOverview } from "@/lib/mock/resume";
import PageCard from "@/components/ui/PageCard";

export default function ResumeOverview() {
    return (
        <PageCard>
            <h2 className="text-lg font-semibold">
                Resume Overview
            </h2>

            <div className="mt-6 space-y-4">

                <div>
                    <p className="text-sm text-muted-foreground">
                        Current Resume
                    </p>

                    <p className="font-medium">
                        {resumeOverview.fileName}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">
                        ATS Score
                    </p>

                    <p className="text-2xl font-bold">
                        {resumeOverview.atsScore}%
                    </p>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">
                        Last Updated
                    </p>

                    <p className="font-medium">
                        {resumeOverview.lastUpdated}
                    </p>
                </div>

            </div>
        </PageCard>
    );
}