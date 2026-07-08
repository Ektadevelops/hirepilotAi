import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full border px-4 py-1 text-sm font-medium">
        🚀 AI-Powered Interview Preparation
      </span>

      <h1 className="mt-8 max-w-4xl text-6xl font-extrabold leading-tight tracking-tight">
        Ace Every Interview with{" "}
        <span className="text-primary">HirePilot AI</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Practice mock interviews, improve your resume, receive
        AI-powered feedback, and track your interview progress
        from one dashboard.
      </p>

      <div className="mt-10 flex gap-4">
        <Link href="/dashboard">
          <Button size="lg">
            Start Free
          </Button>
        </Link>

        <Button variant="outline" size="lg">
          Watch Demo
        </Button>
      </div>
    </section>
  );
}