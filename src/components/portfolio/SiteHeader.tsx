import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks, profile } from "@/lib/portfolio-content";

import { Fill } from "./primitives";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto max-w-6xl rounded-2xl">
        <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#home" className="flex min-w-0 items-center gap-2.5 font-display text-sm font-semibold">
            <span className="size-2.5 shrink-0 rounded-full bg-gradient-brand shadow-glow" aria-hidden="true" />
            <Fill value={profile.name} className="truncate" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-glass hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="glow" size="sm" className="hidden rounded-full sm:inline-flex">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button
              variant="glass"
              size="icon"
              className="rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {open ? (
          <nav id="mobile-nav" aria-label="Mobile" className="grid gap-1 border-t border-border p-3 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
