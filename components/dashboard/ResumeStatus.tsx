export default function ResumeStatus() {
    return (
        <div className="rounded-2xl border bg-card p-6">
            <h3 className="text-lg font-semibold">
                Resume Status
            </h3>

            <p className="mt-4 text-4xl font-bold">
                82%
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
                ATS Score
            </p>

            <div className="mt-6 rounded-lg bg-green-100 px-3 py-2 text-sm text-green-700">
                Looking Good ✅
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
                Last updated 2 hours ago
            </p>
        </div>
    );
}