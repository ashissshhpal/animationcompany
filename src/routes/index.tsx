import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Aurora, FloatingShapes } from "@/components/site/Backdrop";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal, TextReveal } from "@/components/site/Reveal";
import { WorkGrid } from "@/components/site/WorkGrid";
import { STATS, TESTIMONIALS } from "@/data/site";
import { useSiteContent } from "@/data/content";
import { heroReel } from "@/data/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Animation Company — 3D, 2D & Motion Design Studio in Mumbai" },
      {
        name: "description",
        content:
          "Animation Company is a Mumbai creative studio crafting cinematic 3D, 2D, motion graphics, explainers and VFX for global brands.",
      },
      { property: "og:title", content: "Animation Company — Cinematic Animation Studio" },
      {
        property: "og:description",
        content: "Cinematic 3D, 2D, motion graphics and VFX for brands that want to be remembered.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <Aurora dense />
      <FloatingShapes />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <motion.p
          className="accent-caps text-xs text-primary"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Animation studio · Mumbai
        </motion.p>

        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[0.94] tracking-[-0.03em]">
          <TextReveal text="We animate" delay={0.2} />
          <br />
          <span className="text-primary">
            <TextReveal text="what brands" delay={0.35} />
          </span>
          <br />
          <TextReveal text="can only imagine." delay={0.5} />
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-lg text-muted-foreground"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        >
          A full-pipeline animation studio building cinematic 3D, hand-crafted 2D, motion systems and
          VFX for brands that refuse to look like everyone else.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
        >
          <MagneticButton href="https://wa.me/918763028364?text=Hello%20Ashish%20">Start a project</MagneticButton>
          <MagneticButton href="https://www.youtube.com/playlist?list=PLZ09Ul-rLNps" variant="glass">
            View the reel
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y, scale }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto hidden h-[38vh] max-w-6xl overflow-hidden rounded-t-[3rem] opacity-35 lg:block"
      >
        <img
          src={heroReel}
          alt="Abstract crimson waveform still from an Animation Company title sequence"
          width={1600}
          height={1008}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </motion.div>
    </section>
  );
}

function Marquee() {
  const words = ["3D Animation", "Motion Graphics", "Explainers", "VFX", "2D Craft", "Brand Motion"];
  return (
    <div className="relative overflow-hidden border-y border-border/60 py-6">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold text-foreground/45">
            {w}
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="neu rounded-3xl p-8">
              <p className="font-display text-5xl font-bold text-primary">{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ServicesPreview() {
  const { services } = useSiteContent();

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <Reveal>
        <p className="accent-caps text-xs text-primary">What we do</p>
        <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.02em]">
          Six disciplines, one production pipeline.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={(i % 3) * 0.08}>
            <article className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-2">
              <span className="font-display text-sm font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{service.title}</h3>
              <p className="mt-2 text-sm text-primary/80">{service.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              <span className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-primary/15 blur-2xl transition-all duration-700 group-hover:bottom-[-3rem] group-hover:right-[-3rem]" />
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12">
          <MagneticButton to="/services" variant="outline">
            Explore all services
          </MagneticButton>
        </div>
      </Reveal>
    </section>
  );
}

function WorkPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="accent-caps text-xs text-primary">Selected work</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold tracking-[-0.02em]">
              Frames worth pausing on.
            </h2>
          </div>
          <Link to="/portfolio" className="text-sm font-semibold text-primary hover:underline">
            All projects →
          </Link>
        </div>
      </Reveal>

      <div className="mt-14">
        <WorkGrid filterable={false} limit={6} />
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24">
      <Aurora />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="accent-caps text-xs text-primary">Clients</p>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold tracking-[-0.02em]">
            The part they tell other people.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col justify-between rounded-3xl p-8">
                <blockquote className="text-lg leading-relaxed text-foreground/90">“{t.quote}”</blockquote>
                <figcaption className="mt-8">
                  <p className="font-display font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-28">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-20 text-center md:px-16">
          <Aurora />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Got something that deserves to move?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Tell us the idea, the deadline and the budget. We'll tell you honestly what we'd do with it.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <MagneticButton href="https://wa.me/918763028364?text=Hello%20Ashish%20">Start a project</MagneticButton>
              <MagneticButton href="mailto:info@animationcompany.in" variant="outline">
                info@animationcompany.in
              </MagneticButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <ServicesPreview />
      <WorkPreview />
      <Testimonials />
      <CTA />
    </>
  );
}
