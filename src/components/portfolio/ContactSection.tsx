import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Github, Instagram, Linkedin, Loader2, Mail, Send, type LucideIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { profile, socials } from "@/lib/portfolio-content";

import { Fill, isPlaceholder, Reveal, Section } from "./primitives";

export const socialIcons: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const empty = { name: "", email: "", message: "", trap: "" };

export function ContactSection() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
        toast.success("Message sent. Thank you!");
      } else {
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(false);
    mutation.mutate({ data: parsed.data });
  };

  const field = (key: "name" | "email" | "message") => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });

  const inputClass = "h-11 rounded-xl border-input bg-glass text-base placeholder:text-muted-foreground/70";

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let's connect"
      lead="Have a question, an opportunity or just want to say hello? Send me a message."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal className="glass rounded-3xl p-7 sm:p-9">
          <h3 className="text-xl font-semibold">Contact details</h3>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 text-sm">
              <p className="text-muted-foreground">Email</p>
              {isPlaceholder(profile.email) ? (
                <Fill value={profile.email} className="mt-1 inline-block break-all" />
              ) : (
                <a href={`mailto:${profile.email}`} className="font-medium break-all text-foreground hover:text-primary">
                  {profile.email}
                </a>
              )}
            </div>
          </div>

          <h3 className="mt-9 text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">Profiles</h3>
          <ul className="mt-4 grid gap-3">
            {socials.map((social) => {
              const Cmp = socialIcons[social.id] ?? Mail;
              return (
                <li key={social.id} className="flex items-center gap-3 text-sm">
                  <span className="glass flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <Cmp className="size-4.5" aria-hidden="true" />
                  </span>
                  {social.url ? (
                    <a href={social.url} target="_blank" rel="noreferrer" className="font-medium hover:text-primary">
                      {social.label}
                    </a>
                  ) : (
                    <Fill value={`[${social.label} link]`} />
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={100} className="glass rounded-3xl p-7 sm:p-9">
          <form onSubmit={onSubmit} noValidate className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input {...field("name")} autoComplete="name" maxLength={100} placeholder="Your name" className={inputClass} />
                {errors.name ? (
                  <p id="contact-name-error" className="text-sm text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  {...field("email")}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  placeholder="you@example.com"
                  className={inputClass}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="text-sm text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                {...field("message")}
                rows={6}
                maxLength={2000}
                placeholder="Write your message here"
                className="rounded-xl border-input bg-glass text-base placeholder:text-muted-foreground/70"
              />
              {errors.message ? (
                <p id="contact-message-error" className="text-sm text-destructive">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {/* Hidden from people; bots tend to fill it. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.trap}
                onChange={(e) => setValues((v) => ({ ...v, trap: e.target.value }))}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                type="submit"
                variant="glow"
                size="lg"
                className="h-12 rounded-full px-7 text-base"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" /> Sending
                  </>
                ) : (
                  <>
                    Send message <Send aria-hidden="true" />
                  </>
                )}
              </Button>
              <p role="status" className="flex items-center gap-2 text-sm text-primary">
                {sent ? (
                  <>
                    <CheckCircle2 className="size-4" aria-hidden="true" /> Your message was sent.
                  </>
                ) : null}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
