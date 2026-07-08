import {
  Bot,
  FileText,
  TrendingUp,
  Trophy,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back 👋
        </h1>

        <p className="mt-2 text-muted-foreground">
          Here's a quick overview of your interview preparation.
        </p>
      </div>

      {/* Statistics */}
      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Mock Interviews"
          value="24"
          icon={Bot}
        />

        <StatCard
          title="ATS Score"
          value="92%"
          icon={FileText}
        />

        <StatCard
          title="Interview Score"
          value="78%"
          icon={TrendingUp}
        />

        <StatCard
          title="Skills Mastered"
          value="12"
          icon={Trophy}
        />
      </section>

      {/* Placeholder */}
      <section className="rounded-2xl border border-dashed p-10 text-center">
        <h2 className="text-2xl font-semibold">
          More dashboard widgets coming soon 🚀
        </h2>

        <p className="mt-2 text-muted-foreground">
          Next we'll add charts, recent interviews, AI suggestions, and activity timeline.
        </p>
      </section>
    </div>
  );
}