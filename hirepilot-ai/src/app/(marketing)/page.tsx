import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-6">
      <h1 className="text-5xl font-bold text-center">
        HirePilot AI
      </h1>

      <p className="mt-4 max-w-2xl text-center text-muted-foreground text-lg">
        Practice AI-powered interviews, analyze your resume,
        track your progress, and land your dream job.
      </p>

      <div className="mt-8 flex gap-4">
        <Button >
          <Link href="/dashboard">
            Get Started
          </Link>
        </Button>

        <Button variant="outline">
          Learn More
        </Button>
      </div>
    </main>
  );
}