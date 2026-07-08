import Navbar from "@/components/app/Navbar";
import Hero from "@/components/common/Hero";
import Features from "@/components/common/Features";
import DashboardPreview from "@/components/common/DashboardPreview";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
    </>
  );
}