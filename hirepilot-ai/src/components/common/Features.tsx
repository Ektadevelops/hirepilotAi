import {
  Bot,
  FileText,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    title: "AI Mock Interviews",
    description:
      "Practice realistic technical and HR interviews powered by AI.",
    icon: Bot,
  },
  {
    title: "Resume Analyzer",
    description:
      "Get ATS score, keyword suggestions, and resume improvements.",
    icon: FileText,
  },
  {
    title: "Progress Tracking",
    description:
      "Monitor your interview performance and improve over time.",
    icon: TrendingUp,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold">
          Everything You Need
        </h2>

        <p className="mt-4 text-muted-foreground">
          One platform to prepare for interviews,
          optimize your resume, and track your journey.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl border p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3">
                <Icon className="h-7 w-7 text-primary" />
              </div>

              <h3 className="text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}