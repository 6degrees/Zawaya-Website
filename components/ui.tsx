import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "light";

export function buttonClass(variant: ButtonVariant = "primary") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-brand text-white hover:bg-navy-900",
    outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
    light: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-navy-900",
  };
  return `${base} ${variants[variant]}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const chevronTone = variant === "outline" ? "ink" : "white";
  return (
    <Link href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
      {arrow && <BrandChevron tone={chevronTone} className="h-3.5 w-3.5" />}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[110rem] px-6 sm:px-8 lg:px-12 xl:px-16 ${className}`}>{children}</div>;
}

type Tone = "paper" | "white" | "navy";

const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  navy: "bg-navy-900 text-white",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 lg:py-32 ${toneClass[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

// Circular chevron button used on tiles and hero actions.
export function CircleArrow({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const styles = tone === "light" ? "bg-white text-navy-900" : "bg-ink text-white";
  return (
    <span
      aria-hidden
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${styles} ${className}`}
    >
      <BrandChevron tone={tone === "light" ? "ink" : "white"} className="h-4 w-4" />
    </span>
  );
}

/** Brand accent chevron — gradient by default; white/ink for buttons. */
export function BrandChevron({
  className = "",
  tone = "gradient",
}: {
  className?: string;
  tone?: "gradient" | "white" | "ink";
}) {
  const toneClass =
    tone === "white" ? "brand-chevron-white" : tone === "ink" ? "brand-chevron-ink" : "";
  return <span aria-hidden className={`brand-chevron ${toneClass} ${className}`} />;
}

// Kept name for existing heading usage; renders the brand chevron.
export function OverlapDots({ className = "" }: { className?: string }) {
  return (
    <span className={`mx-[0.12em] inline-flex items-center align-middle ${className}`}>
      <BrandChevron className="h-[0.78em] w-[0.78em]" />
    </span>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-brand-300" : "text-brand";
  return (
    <p className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${color}`}>
      <BrandChevron className="h-[0.85em] w-[0.85em]" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "white",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
}) {
  const isDark = tone === "navy";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow tone={isDark ? "light" : "dark"}>{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-4xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-6 text-lg leading-relaxed ${isDark ? "text-white/70" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
