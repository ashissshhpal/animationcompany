import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "solid" | "outline" | "glass";
  disabled?: boolean;
  className?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  solid: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
  glass: "glass text-foreground hover:text-primary",
};

/** Button that leans toward the cursor while hovered. */
export function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "solid",
  disabled,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.28,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.36,
    });
  };

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === "solid" && (
        <span
          aria-hidden
          className="absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ background: "var(--primary)" }}
        />
      )}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;
  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? "transform .5s cubic-bezier(.16,1,.3,1)" : "transform .12s linear",
  };

  return (
    <span
      ref={ref}
      className="inline-block"
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={style}
    >
      {to ? (
        <Link to={to} className={classes}>
          {inner}
        </Link>
      ) : href ? (
        <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={classes}>
          {inner}
        </button>
      )}
    </span>
  );
}
