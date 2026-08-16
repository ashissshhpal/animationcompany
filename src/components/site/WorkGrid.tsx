import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSiteContent } from "@/data/content";
import type { CmsProject } from "@/lib/content.functions";
import { imageFor, videoFor } from "@/data/media";

function Card({ project, onOpen, index }: { project: CmsProject; onOpen: () => void; index: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="group relative block w-full overflow-hidden rounded-3xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
          <img
            src={project.image_url || imageFor(project.slug)}
          alt={project.title}
            loading="lazy"
            width={1280}
            height={960}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />


          <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-cream/70">
              {project.year}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-cream">{project.title}</h3>
            <p className="mt-2 max-w-sm translate-y-2 text-sm text-cream/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {project.blurb}
            </p>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

function youtubeEmbedFromPlaylist(url: string) {
  try {
    const u = new URL(url);
    const list = u.searchParams.get("list");
    if (list) return `https://www.youtube.com/embed/videoseries?list=${list}`;
  } catch (e) {
    // fallthrough
  }
  return url;
}

export function WorkGrid({ filterable = true, limit }: { filterable?: boolean; limit?: number }) {
  const { projects } = useSiteContent();
  const [active, setActive] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const tabs = useMemo(() => ["All"], []);

  const items = useMemo(() => {
    const filtered = projects;
    return limit ? filtered.slice(0, limit) : filtered;
  }, [limit, projects]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, items.length]);

  const current = openIndex === null ? null : items[openIndex];

  return (
    <>
      {filterable && (
        <div className="mb-10 flex flex-wrap gap-2">
          {tabs.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                active === cat ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {active === cat && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((project, i) => (
            <Card key={project.slug} project={project} index={i} onOpen={() => setOpenIndex(i)} />
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-ink/85 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} preview`}
            onClick={() => setOpenIndex(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Video or image preview */}
              {(() => {
                const vs = videoFor(current.slug);
                if (vs.type === "local") {
                // show full frame inside modal without cropping
                return (
                  <video
                    src={vs.src}
                    controls
                    autoPlay
                    playsInline
                    className="w-full rounded-3xl object-contain max-h-[80vh]"
                  />
                );
              }

              const embed = youtubeEmbedFromPlaylist(vs.playlistUrl);
              return (
                <div className="relative w-full overflow-hidden rounded-3xl" style={{ height: "80vh" }}>
                  <iframe
                    title={`${current.title} — video`}
                    src={embed}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    className="absolute inset-0 h-full w-full rounded-3xl"
                    allowFullScreen
                  />
                </div>
              );
              })()}

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-cream">{current.title}</h3>
                  <p className="mt-1 max-w-xl text-sm text-cream/70">{current.blurb}</p>
                </div>
                <p className="text-sm text-cream/60">{current.year}</p>
              </div>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setOpenIndex(null)}
                className="glass absolute -top-4 right-0 grid h-11 w-11 place-items-center rounded-full text-cream md:-right-4"
              >
                ✕
              </button>
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length))}
                className="glass absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-cream"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => setOpenIndex((i) => (i === null ? i : (i + 1) % items.length))}
                className="glass absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-cream"
              >
                ›
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
