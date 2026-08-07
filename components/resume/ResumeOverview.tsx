import { resumeOverview } from "@/lib/mock/resume";

export default function ResumeOverview() {
    return (
        <div className="rounded-2xl border bg-card p-6">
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
        </div>
    );
}