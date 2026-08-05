import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type FeatureCardProps = {
  icon?: React.ReactNode;
  title: string;
  description: string;
};

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <CardHeader>
        {icon}

        <CardTitle>{title}</CardTitle>

        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export default FeatureCard;
