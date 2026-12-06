import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";

export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  aside?: ReactNode;
  breadcrumbs?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-28 text-white lg:pb-28 lg:pt-32">
      <div className="absolute inset-0 bg-brand-gradient opacity-35" />
      <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="absolute -top-40 right-0 -z-10 size-[36rem] rounded-full bg-brand/25 blur-3xl" />
      <Container>
        {breadcrumbs && <div className="mb-10 text-sm text-white/55">{breadcrumbs}</div>}
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="text-balance text-5xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            {description && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">{description}</p>}
            {actions && <div className="mt-10 flex flex-wrap gap-4">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
