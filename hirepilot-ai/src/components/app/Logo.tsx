import Link from "next/link";
import { Bot } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Bot className="h-6 w-6" />
      </div>

      <span className="text-xl font-bold">
        HirePilot AI
      </span>
    </Link>
  );
}