import {
  LayoutDashboard,
  Bot,
  FileText,
  MessageSquare,
  TrendingUp,
  Settings,
} from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Interview",
    href: "/interview",
    icon: Bot,
  },
  {
    title: "Resume Analyzer",
    href: "/resume",
    icon: FileText,
  },
  {
    title: "Feedback",
    href: "/feedback",
    icon: MessageSquare,
  },
  {
    title: "Progress",
    href: "/progress",
    icon: TrendingUp,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];