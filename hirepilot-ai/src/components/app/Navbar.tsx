import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden gap-8 md:flex">
          <Link href="#features" className="text-sm hover:text-primary">
            Features
          </Link>

          <Link href="#pricing" className="text-sm hover:text-primary">
            Pricing
          </Link>

          <Link href="#faq" className="text-sm hover:text-primary">
            FAQ
          </Link>
        </nav>

        <Button>Login</Button>
      </div>
    </header>
  );
}