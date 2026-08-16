import { createFileRoute } from "@tanstack/react-router";
import { Aurora } from "@/components/site/Backdrop";
import { Reveal, TextReveal } from "@/components/site/Reveal";
import { MagneticButton } from "@/components/site/MagneticButton";
import { useSiteContent } from "@/data/content";
import { imageFor, serviceImageFor } from "@/data/media";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — 3D, 2D, Motion Graphics, Explainers & VFX" },
      {
        name: "description",
        content:
          "Animation  services: full-pipeline 3D animation, 2D character craft, motion graphics systems, explainer videos, VFX compositing and brand motion identities.",
      },
      { property: "og:title", content: "Services — Animation Company" },
      {
        property: "og:description",
        content: "Full-pipeline animation services from concept and script through final render and grade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const PROCESS = [
  { step: "01", title: "Discovery", body: "We interrogate the brief, the audience and the metric that matters before a single frame exists." },
  { step: "02", title: "Direction", body: "Scripts, boards, style frames and a moodboard you can actually approve with confidence." },
  { step: "03", title: "Production", body: "Animation, lookdev, sound and compositing run in parallel with weekly review cuts." },
  { step: "04", title: "Delivery", body: "Master files, cutdowns, aspect ratios and source projects — packaged for every channel." },
];

function Services() {
  const { services } = useSiteContent();

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40">
        <Aurora dense />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="accent-caps text-xs text-primary">Services</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">
            <TextReveal text="One studio for the whole pipeline." />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            From the first scribble to the final grade — no handoffs, no lost intent, no agency middlemen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-24 px-6 py-20">
        {services.map((service, i) => (
          <Reveal key={service.slug}>
            <article
              className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>figure]:order-last" : ""}`}
            >
              <div>
                <span className="accent-caps text-xs text-primary">
                  {String(i + 1).padStart(2, "0")} · {service.tagline}
                </span>
                <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.03] tracking-[-0.02em]">
                  {service.title}
                </h2>
                <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{service.description}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="group relative overflow-hidden rounded-[2rem]">
                <div className="relative aspect-4/3 overflow-hidden rounded-[2rem]">
                  <img
                    src={service.image_url || serviceImageFor(service.slug) || imageFor(service.slug)}
                    alt={`${service.title} example still by Animation Company`}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 to-transparent mix-blend-multiply" />
                </div>
              </figure>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="relative overflow-hidden py-24">
        <Aurora />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="accent-caps text-xs text-primary">How we work</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold tracking-[-0.02em]">
              A process built to remove surprises.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="neu h-full rounded-3xl p-8">
                  <p className="font-display text-4xl font-bold text-primary/40">{p.step}</p>
                  <h3 className="mt-4 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <Reveal>
          <div className="glass rounded-[2.5rem] px-8 py-16 text-center">
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.02em]">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Send the brief. We'll recommend the format that gets the result — even if it's the smaller one.
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="https://wa.me/918763028364?text=Hello%20Ashish%20">Talk to us</MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
