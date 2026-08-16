import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Aurora, FloatingShapes } from "@/components/site/Backdrop";
import { Reveal, TextReveal } from "@/components/site/Reveal";
import { MagneticButton } from "@/components/site/MagneticButton";
import { BRAND, SOCIALS } from "@/data/site";
import { useSiteContent } from "@/data/content";
import { contactSchema, submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Start an Animation Project with Animation Company" },
      {
        name: "description",
        content:
          "Talk to Animation Company in Mumbai about 3D, 2D, motion graphics, explainer or VFX work. Share your brief, deadline and budget to get a same-week reply.",
      },
      { property: "og:title", content: "Contact — Animation Company" },
      { property: "og:description", content: "Share your brief and we'll reply within one working day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const BUDGETS = ["Under ₹2L", "₹2L – ₹6L", "₹6L – ₹15L", "₹15L+"];

const field =
  "w-full rounded-2xl border border-glass-border bg-background/40 px-4 py-3.5 text-sm text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

function Contact() {
  const { services } = useSiteContent();
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setFormError("Something went wrong. Please email us at " + BRAND.email + ".");
    }
  }

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-40">
        <Aurora dense />
        <FloatingShapes />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="accent-caps text-xs text-primary">Contact</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">
            <TextReveal text="Let's make something move." />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Tell us about the project. We reply to every serious brief within one working day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="glass rounded-[2rem] p-8 md:p-10">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-16 text-center"
                  >
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-2xl text-primary-foreground">
                      ✓
                    </div>
                    <h2 className="mt-6 font-display text-3xl font-bold">Brief received.</h2>
                    <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
                      Thanks — we've got it. Expect a reply from our team within one working day.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-5"
                    noValidate
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide">
                          Name
                        </label>
                        <input id="name" name="name" className={field} placeholder="Your full name" />
                        {errors['name'] && <p className="mt-1.5 text-xs text-destructive">{errors['name']}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-wide">
                          Email
                        </label>
                        <input id="email" name="email" type="email" className={field} placeholder="you@company.com" />
                        {errors['email'] && <p className="mt-1.5 text-xs text-destructive">{errors['email']}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="phone" className="mb-2 block text-xs font-semibold tracking-wide">
                          Phone <span className="text-muted-foreground">(optional)</span>
                        </label>
                        <input id="phone" name="phone" className={field} placeholder="+91" />
                      </div>
                      <div>
                        <label htmlFor="service" className="mb-2 block text-xs font-semibold tracking-wide">
                          Service
                        </label>
                        <select id="service" name="service" className={field} defaultValue="">
                          <option value="">Not sure yet</option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-2 text-xs font-semibold tracking-wide">Budget range</legend>
                      <div className="flex flex-wrap gap-2">
                        {BUDGETS.map((b) => (
                          <label
                            key={b}
                            className="cursor-pointer rounded-full border border-glass-border px-4 py-2 text-sm transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
                          >
                            <input type="radio" name="budget" value={b} className="sr-only" />
                            {b}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-wide">
                        Project brief
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className={field}
                        placeholder="What are we making, who is it for, and when do you need it?"
                      />
                      {errors['message'] && <p className="mt-1.5 text-xs text-destructive">{errors['message']}</p>}
                    </div>

                    {formError && <p className="text-sm text-destructive">{formError}</p>}

                    <div className="mt-2">
                      <MagneticButton type="submit" disabled={status === "sending"}>
                        {status === "sending" ? "Sending…" : "Send the brief"}
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-6">
              <div className="neu rounded-[2rem] p-8">
                <h2 className="font-display text-xl font-bold">Studio</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Email</dt>
                    <dd>
                      <a href={`mailto:${BRAND.email}`} className="font-medium text-primary hover:underline">
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Phone</dt>
                    <dd>
                      <a href={BRAND.phoneHref} className="font-medium text-primary hover:underline">
                        {BRAND.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Address</dt>
                    <dd className="font-medium">{BRAND.address}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Hours</dt>
                    <dd className="font-medium">Mon – Sat · 10:00 – 19:00 IST</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-2">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="glass rounded-full px-4 py-2 text-xs font-semibold transition-colors hover:text-primary"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass overflow-hidden rounded-[2rem] p-2">
                <iframe
                  title="Animation Company studio location in Andheri West, Mumbai"
                  src="https://www.google.com/maps?q=Andheri%20West%2C%20Mumbai&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[320px] w-full rounded-[1.6rem] border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
