import { createFileRoute } from "@tanstack/react-router";
import { Aurora } from "@/components/site/Backdrop";
import { Reveal, TextReveal } from "@/components/site/Reveal";
import { WorkGrid } from "@/components/site/WorkGrid";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Animation Company Work in 3D, 2D, Motion & VFX" },
      {
        name: "description",
        content:
          "Browse selected animation projects by Animation Company: cinematic 3D product films, 2D narrative work, broadcast motion systems, explainers and VFX.",
      },
      { property: "og:title", content: "Portfolio — Animation Company" },
      { property: "og:description", content: "Selected 3D, 2D, motion graphics, explainer and VFX projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40">
        <Aurora />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="accent-caps text-xs text-primary">Portfolio</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">
            <TextReveal text="Every frame, made on purpose." />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Filter by discipline, then click any project to open a fullscreen preview. Use the arrow keys
            to move through the gallery.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <WorkGrid />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <Reveal>
          <div className="glass rounded-[2.5rem] px-8 py-16 text-center">
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.02em]">
              Want to see the full reel?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              We'll send over case studies matched to your industry and format.
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="https://www.youtube.com/playlist?list=PLZ09Ul-rLNps">Request the reel</MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
