import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const isPlaceholder = (value: string) => value.trim().startsWith("[");

/** Renders text; values in [brackets] get the dashed "still to fill in" look. */
export function Fill({ value, className }: { value: string; className?: string }) {
  if (!isPlaceholder(value)) return <span className={className}>{value}</span>;
  return (
    <span
      className={cn("placeholder-mark rounded-md px-1.5 py-0.5", className)}
      title="Placeholder: replace with your details"
    >
      {value}
    </span>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
          <span className="font-display text-muted-foreground">{index}</span>
          <span className="h-px w-10 bg-gradient-brand" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="mt-4 text-3xl font-semibold text-balance sm:text-5xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{lead}</p> : null}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
