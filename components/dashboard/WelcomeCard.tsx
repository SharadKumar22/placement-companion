import { Button } from "@/components/ui/button";

export default function WelcomeCard() {
    return (
        <div className="rounded-2xl border bg-card p-6">
            <h1 className="text-3xl font-bold">
                Welcome back 👋
            </h1>

            <p className="mt-2 text-muted-foreground">
                Continue preparing for your next placement opportunity.
            </p>

            <div className="mt-6 flex gap-3">
                <Button>
                    Start Mock Interview
                </Button>

                <Button variant="outline">
                    Practice DSA
                </Button>
            </div>
        </div>
    );
}