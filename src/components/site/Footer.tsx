import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { BRAND, SOCIALS } from "@/data/site";
import { useSiteContent } from "@/data/content";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export function Footer() {
  const { services } = useSiteContent();

  return (
    <footer className="grain relative overflow-hidden border-t border-border">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[40vh] w-[80vw] -translate-x-1/2 rounded-full bg-primary/12 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              An animation studio in {BRAND.city} making cinematic 2D, 3D and motion work for brands that
              care how they move.
            </p>
          </div>

          <div>
            <h2 className="accent-caps text-[11px] text-primary">Studio</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="text-muted-foreground transition-colors hover:text-primary">Home</Link></li>
              <li><Link to="/portfolio" className="text-muted-foreground transition-colors hover:text-primary">Portfolio</Link></li>
              <li><Link to="/services" className="text-muted-foreground transition-colors hover:text-primary">Services</Link></li>
              <li><Link to="/contact" className="text-muted-foreground transition-colors hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="accent-caps text-[11px] text-primary">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 4).map((s) => (
                <li key={s.slug}>
                  <Link to="/services" className="text-muted-foreground transition-colors hover:text-primary">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="accent-caps text-[11px] text-primary">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${BRAND.email}`} className="text-muted-foreground transition-colors hover:text-primary">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href={BRAND.phoneHref} className="text-muted-foreground transition-colors hover:text-primary">
                  {BRAND.phone}
                </a>
              </li>
              <li className="text-muted-foreground">{BRAND.city}</li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-4">
  {SOCIALS.map((s) => {
    const Icon =
      s.label === "Instagram"
        ? FaInstagram
        : s.label === "Facebook"
          ? FaFacebook
          : s.label === "LinkedIn"
            ? FaLinkedin
            : FaYoutube;

    return (
      <li key={s.label}>
        <a
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className="inline-flex text-foreground/70 transition-colors hover:text-primary"
        >
          <Icon className="h-5 w-5" />
        </a>
      </li>
    );
  })}
</ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Made in Mumbai, one frame at a time.</p>
        </div>
      </div>
    </footer>
  );
}
