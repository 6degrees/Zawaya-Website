import Image from "next/image";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { asset } from "@/lib/asset";

// Brand panel: photography when `src` is set, otherwise the gradient placeholder.
// `caption` and `arrow` add the labelled tile treatment used on the home page.
export default function Visual({
  icon: Icon,
  label,
  caption,
  arrow = false,
  src,
  className = "",
  rounded = "rounded-3xl",
  size = "md",
}: {
  icon?: LucideIcon;
  label?: string;
  caption?: string;
  arrow?: boolean;
  src?: string;
  className?: string;
  rounded?: string;
  size?: "sm" | "md" | "lg";
}) {
  const iconSize = size === "lg" ? "size-20" : size === "md" ? "size-14" : "size-10";
  const isTile = Boolean(caption || arrow);
  const alt = label ?? caption ?? "Zawaya brand visual";

  return (
    <div
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
      className={`relative isolate overflow-hidden bg-brand-gradient-br ${rounded} ${className}`}
    >
      {src ? (
        <>
          <Image src={asset(src)} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/15 to-transparent" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-grid opacity-50" />
          <svg
            className="absolute inset-0 size-full text-white/15"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path d="M0 240 L120 170 L220 210 L400 90" strokeWidth="1.5" />
            <path d="M0 280 L140 220 L260 250 L400 150" strokeWidth="1" />
            <rect x="250" y="40" width="90" height="200" strokeWidth="1" />
            <rect x="290" y="90" width="50" height="150" strokeWidth="1" />
          </svg>

          {Icon && !isTile && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center justify-center rounded-2xl border border-white/20 bg-black/10 p-6 backdrop-blur">
                <Icon className={`${iconSize} text-white`} strokeWidth={1.25} aria-hidden />
              </div>
            </div>
          )}

          {Icon && isTile && (
            <div className="absolute left-6 top-6 flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur">
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
            </div>
          )}
        </>
      )}

      {isTile && (
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
          {caption && <p className="text-sm font-semibold uppercase tracking-[0.15em] text-white">{caption}</p>}
          {arrow && (
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy-900">
              <ArrowUpRight className="size-5" aria-hidden />
            </span>
          )}
        </div>
      )}
    </div>
  );
}
