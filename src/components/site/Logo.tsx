import mark from "@/assets/animation-agency-mark.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center">
        <img
          src="/logo.png"
          alt="Animation Company logo"
          width={36}
          height={36}
          className="relative h-9 w-9 object-contain"
        />
        <span aria-hidden className="absolute inset-1 rounded-full bg-primary/30 blur-lg" />
      </span>
      <span className="font-display text-[15px] font-bold uppercase leading-none tracking-[0.16em]">
        Animation
        <span className="text-primary">.</span>Company
      </span>
    </span>
  );
}
