import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import FeatureCard from "@/components/features/FeatureCard";

const features = [
  {
    title: "DSA Tracker",
    description: "Track your DSA progress and identify areas for improvement."
  },
  {
    title: "Resume Analyzer",
    description: "Get insights on your resume and improve your chances of getting noticed."
  },
  {
    title: "Company Tracker",
    description: "Keep track of company applications and stay organized."
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-background">
        <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-6 text-center">
          <span className="rounded-full border px-4 py-1 text-sm text-muted-foreground">
            🚀 Placement Companion
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Crack Your Dream Placement,
            <br />
            <span className="text-primary">One Step at a Time.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Track DSA progress, analyze your resume, manage company applications,
            and prepare smarter—all in one place.
          </p>

          <div className="mt-10 flex gap-4">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </section>
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl text-center font-bold tracking-tight sm:text-5xl lg:text-5xl">
            Everything You Need
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            All the essential tools to prepare for placements in one place.
          </p>
        </section>
      </main>
    </>
  );
}