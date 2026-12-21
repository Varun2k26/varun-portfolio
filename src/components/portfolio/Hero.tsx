import { ArrowRight, Download, Sparkles, User } from "lucide-react";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-content";

import { Fill } from "./primitives";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pt-32 pb-16 sm:px-8 sm:pt-40 lg:min-h-[92vh] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-24"
    >
      <div className="min-w-0">
        <p
          className="intro glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
          style={delay(100)}
        >
          <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
          {profile.title} · Artificial Intelligence and Data Science
        </p>

        <h1
          id="home-title"
          className="intro mt-6 text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl"
          style={delay(250)}
        >
          Hi, I'm{" "}
          <span className="text-gradient" title="Placeholder: replace with your name">
            {profile.name}
          </span>
        </h1>

        <p
          className="intro-wipe mt-5 font-display text-lg font-medium text-foreground sm:text-2xl"
          style={delay(900)}
        >
          {profile.tagline}
        </p>

        <p className="intro mt-5 max-w-xl text-base text-muted-foreground sm:text-lg" style={delay(1300)}>
          {profile.intro}
        </p>

        <div className="intro mt-9 flex flex-wrap items-center gap-3" style={delay(1500)}>
          <Button asChild variant="glow" size="lg" className="h-12 rounded-full px-7 text-base">
            <a href="#contact">
              Get in touch <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="glass" size="lg" className="h-12 rounded-full px-7 text-base">
            <a href="#projects">View projects</a>
          </Button>
          {profile.resumeUrl ? (
            <Button asChild variant="ghost" size="lg" className="h-12 rounded-full px-5 text-base">
              <a href={profile.resumeUrl} download>
                <Download aria-hidden="true" /> Download resume
              </a>
            </Button>
          ) : (
            <span
              className="placeholder-mark inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm"
              title="Placeholder: add your resume file"
            >
              <Download className="size-4" aria-hidden="true" /> [Resume: add your file]
            </span>
          )}
        </div>
      </div>

      <div className="intro relative mx-auto aspect-square w-full max-w-sm" style={delay(600)}>
        <div className="orbit-ring absolute inset-0 rounded-full opacity-80 blur-[2px]" aria-hidden="true" />
        <div className="absolute inset-[3px] rounded-full bg-background" aria-hidden="true" />
        <div className="glass absolute inset-4 flex flex-col items-center justify-center gap-3 rounded-full text-center">
          <User className="size-16 text-muted-foreground" strokeWidth={1.2} aria-hidden="true" />
          <span className="placeholder-mark rounded-md px-2 py-1 text-sm" title="Placeholder: add your photo">
            [Your photo]
          </span>
        </div>
        <span
          className="float-chip glass absolute top-6 -left-2 rounded-full px-4 py-2 text-xs font-medium sm:-left-6"
          style={delay(0)}
        >
          Artificial Intelligence
        </span>
        <span
          className="float-chip glass absolute top-1/2 -right-2 rounded-full px-4 py-2 text-xs font-medium sm:-right-8"
          style={delay(-2000)}
        >
          Data Science
        </span>
        <span
          className="float-chip glass absolute bottom-6 left-4 rounded-full px-4 py-2 text-xs font-medium"
          style={delay(-4000)}
        >
          Always learning
        </span>
      </div>
    </section>
  );
}
