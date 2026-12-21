import { Mail } from "lucide-react";

import { navLinks, profile, socials } from "@/lib/portfolio-content";

import { socialIcons } from "./ContactSection";
import { Fill } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} <Fill value={profile.name} />. All rights reserved.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <ul className="flex items-center gap-2" aria-label="Profiles">
          {socials.map((social) => {
            const Cmp = socialIcons[social.id] ?? Mail;
            const box = "flex size-10 items-center justify-center rounded-xl";
            return (
              <li key={social.id}>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className={`glass ${box} transition-colors hover:text-primary`}
                  >
                    <Cmp className="size-4.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className={`placeholder-mark ${box}`} title={`Placeholder: add your ${social.label} link`}>
                    <Cmp className="size-4.5" aria-hidden="true" />
                    <span className="sr-only">{social.label} link not added yet</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
