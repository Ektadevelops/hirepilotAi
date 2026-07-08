import {
  BarChart3,
  Bot,
  FileText,
  Trophy,
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Your Interview Dashboard
          </h2>

          <p className="mt-4 text-muted-foreground">
            Everything you need to prepare for interviews in one place.
          </p>
        </div>

        <div className="mt-16 rounded-3xl border bg-background p-8 shadow-xl">
          {/* Stats */}
          <div className="grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl border p-6">
              <Bot className="mb-4 h-8 w-8 text-primary" />
              <p className="text-3xl font-bold">24</p>
              <p className="text-sm text-muted-foreground">
                Interviews Completed
              </p>
            </div>

            <div className="rounded-2xl border p-6">
              <FileText className="mb-4 h-8 w-8 text-primary" />
              <p className="text-3xl font-bold">92%</p>
              <p className="text-sm text-muted-foreground">
                Resume ATS Score
              </p>
            </div>

            <div className="rounded-2xl border p-6">
              <BarChart3 className="mb-4 h-8 w-8 text-primary" />
              <p className="text-3xl font-bold">78%</p>
              <p className="text-sm text-muted-foreground">
                Interview Accuracy
              </p>
            </div>

            <div className="rounded-2xl border p-6">
              <Trophy className="mb-4 h-8 w-8 text-primary" />
              <p className="text-3xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">
                Skills Mastered
              </p>
            </div>
          </div>

          {/* Mock chart */}
          <div className="mt-10 rounded-2xl border p-8">
            <h3 className="mb-6 text-xl font-semibold">
              Weekly Progress
            </h3>

            <div className="flex h-52 items-end justify-between gap-4">
              {[35, 50, 45, 70, 80, 65, 95].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-t-xl bg-primary"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}