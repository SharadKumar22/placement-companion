import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import FeatureCard from "@/components/features/FeatureCard";
import StepCard from "@/components/features/StepCard";
import { Building2, Calendar, FileText } from "lucide-react";

const features = [
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: "DSA Tracker",
    description: "Track your DSA progress and identify areas for improvement."
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: "Resume Analyzer",
    description: "Get insights on your resume and improve your chances of getting noticed."
  },
  {
    icon: <Building2 className="h-8 w-8 text-primary" />,
    title: "Company Tracker",
    description: "Keep track of company applications and stay organized."
  }
];

const steps = [
  {
    step: 1,
    title: "Create your account",
    description: "Sign up and set up your profile to get started."
  },
  {
    step: 2,
    title: "Track DSA Progress",
    description: "Track your DSA journey and improve consistently."
  },
  {
    step: 3,
    title: "Analyze Resume",
    description: "Get insights on your resume and improve your chances of getting noticed."
  },
  {
    step: 4,
    title: "Manage Applications",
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
        </section>
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl text-center font-bold tracking-tight sm:text-5xl lg:text-5xl">
            Everything You Need
          </h2>
          <p className="mt-6 max-w-4xl mx-auto text-center text-lg text-muted-foreground">
            All the essential tools to prepare for placements in one place.
          </p>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

        </section>
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-4xl mx-auto text-center font-bold tracking-tight sm:text-5xl lg:text-5xl">
            How it Works
          </h2>
          <p className="mt-6 max-w-4xl mx-auto text-center text-lg text-muted-foreground">
            Follow four simple steps to kickstart your placement journey
          </p>
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-border lg:block" />
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.step} className="text-center">
                  <>
                    <div className="text-6xl font-extrabold text-primary/50">
                      {step.step.toString().padStart(2, "0")}
                    </div>
                    <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.description}</p>
                  </>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}