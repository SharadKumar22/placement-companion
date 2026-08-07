import { suggestions } from "@/lib/mock/resume";
import { Lightbulb } from "lucide-react";

export default function SuggestionsCard() {
    return (
        <div className="rounded-2xl border bg-card p-6">
            <h2 className="text-lg font-semibold">
                Suggestions
            </h2>

            <div className="mt-6 space-y-3">
                {suggestions.map((suggestion) => (
                    <div
                        key={suggestion}
                        className="flex items-start gap-3 rounded-xl border p-4"
                    >
                        <Lightbulb className="mt-0.5 h-5 w-5 text-yellow-500" />

                        <p className="text-sm">
                            {suggestion}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}