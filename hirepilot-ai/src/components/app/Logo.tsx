import Link from "next/link";
import { Bot } from "lucide-react";

interface LogoProps {
  collapsed?: boolean;
}

export default function Logo({ collapsed = false }: LogoProps) {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-3"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Bot className="h-5 w-5" />
      </div>

      {!collapsed && (
        <div>
          <h2 className="text-lg font-bold">
            HirePilot AI
          </h2>

          <p className="text-xs text-muted-foreground">
            AI Interview Coach
          </p>
        </div>
      )}
    </Link>
  );
}