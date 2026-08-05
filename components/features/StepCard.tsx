import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type StepCardProps = {
    step: number;
    title: string;
    description: string;
}
function StepCard({ step, title, description }: StepCardProps) {
    return (
        <Card className="flex flex-col items-center gap-4 rounded-lg border p-6 text-center transition-all duration-300 ">
            <div className="text-5xl font-bold text-primary/20">
                {step.toString().padStart(2, "0")}
            </div>
            <CardHeader className="w-full text-center">
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
        </Card>
    );
}
export default StepCard;