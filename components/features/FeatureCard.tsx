import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";

type FeatureCardProps = {
  title: string;
  description: string;
};

function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <Card>
    <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
    </CardHeader>
</Card>
  );
}

export default FeatureCard;
