import {
  Award,
  BarChart3,
  BrainCircuit,
  Cpu,
  ExternalLink,
  Flag,
  GraduationCap,
  ImageIcon,
  MessageSquare,
  Puzzle,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  about,
  certifications,
  education,
  projects,
  softSkills,
  technicalSkills,
} from "@/lib/portfolio-content";

import { Fill, Reveal, Section } from "./primitives";

const icons: Record<string, LucideIcon> = {
  cpu: Cpu,
  brain: BrainCircuit,
  chart: BarChart3,
  message: MessageSquare,
  users: Users,
  flag: Flag,
  puzzle: Puzzle,
};

function Icon({ name }: { name: string }) {
  const Cmp = icons[name] ?? Cpu;
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
      <Cmp className="size-5" aria-hidden="true" />
    </span>
  );
}

export function AboutSection() {
  return (
    <Section id="about" index="01" eyebrow="About me" title="Curious about how machines learn">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Reveal className="glass rounded-3xl p-7 sm:p-9">
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Personal strengths">
            {about.traits.map((trait) => (
              <li key={trait} className="glass rounded-full px-3.5 py-1.5 text-sm text-foreground">
                {trait}
              </li>
            ))}
          </ul>
          <p className="mt-7 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Target className="size-4 text-primary" aria-hidden="true" />
            <span className="font-medium text-foreground">Goal:</span>
            <Fill value={about.goal} />
          </p>
        </Reveal>

        <div className="grid gap-4">
          {about.interests.map((item, i) => (
            <Reveal key={item.title} delay={i * 90} className="glass glass-hover flex gap-4 rounded-2xl p-5">
              <Icon name={item.icon} />
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="What I bring"
      lead="Technical skills I'm building, and the professional skills I rely on every day."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="glass rounded-3xl p-7 sm:p-9">
          <h3 className="text-xl font-semibold">Technical skills</h3>
          <div className="mt-6 space-y-6">
            {technicalSkills.map((group) => (
              <div key={group.group}>
                <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  {group.group}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm">
                      <Fill value={item} className="inline-block rounded-full px-3 py-1" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {softSkills.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 80} className="glass glass-hover rounded-2xl p-5">
              <Icon name={skill.icon} />
              <h3 className="mt-4 text-lg font-semibold">{skill.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{skill.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Things I've built"
      lead="Project details will appear here once they are added."
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <li key={project.name}>
            <Reveal delay={i * 90} className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-3xl">
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border">
                <div
                  className="absolute inset-0 bg-gradient-brand opacity-20 transition-opacity duration-500 group-hover:opacity-35"
                  aria-hidden="true"
                />
                <span className="placeholder-mark relative inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-sm">
                  <ImageIcon className="size-4" aria-hidden="true" /> [Project image]
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold">
                  <Fill value={project.name} />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <Fill value={project.description} className="inline-block" />
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.tech.map((tech, t) => (
                    <li key={`${tech}-${t}`} className="text-xs">
                      <Fill value={tech} className="inline-block rounded-full px-2.5 py-1" />
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6 text-sm">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                    >
                      View project <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Fill value="[Project link]" />
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function EducationSection() {
  return (
    <Section id="education" index="04" eyebrow="Education" title="My academic journey">
      <ol className="relative space-y-6 border-l border-border pl-8 sm:pl-10">
        {education.map((item, i) => (
          <li key={`${item.qualification}-${i}`} className="relative">
            <span
              className="absolute top-6 -left-[2.6rem] flex size-5 items-center justify-center rounded-full bg-gradient-brand shadow-glow sm:-left-[3.1rem]"
              aria-hidden="true"
            >
              <span className="size-2 rounded-full bg-background" />
            </span>
            <Reveal delay={i * 90} className="glass glass-hover rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="flex min-w-0 items-center gap-2.5 text-lg font-semibold">
                  <GraduationCap className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  <Fill value={item.qualification} />
                </h3>
                {item.note ? (
                  <span className="rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {item.note}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                <Fill value={item.institution} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                <Fill value={item.period} />
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      index="05"
      eyebrow="Certifications and achievements"
      title="Milestones along the way"
    >
      <ul className="grid gap-6 md:grid-cols-3">
        {certifications.map((cert, i) => (
          <li key={`${cert.title}-${i}`}>
            <Reveal delay={i * 90} className="glass glass-hover h-full rounded-2xl p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                <Award className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-semibold">
                <Fill value={cert.title} className="inline-block" />
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                <Fill value={cert.issuer} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                <Fill value={cert.year} />
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
