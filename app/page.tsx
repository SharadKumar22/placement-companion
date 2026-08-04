import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";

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
    </main>
    </>
  );
}