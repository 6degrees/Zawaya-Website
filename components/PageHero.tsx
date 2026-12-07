import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { asset } from "@/lib/asset";
import { consultationHref } from "@/lib/site";

export default function PageHero({
  title,
  description,
  ctaHref = consultationHref,
  ctaLabel = "Talk to Us",
  breadcrumbs,
}: {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
  breadcrumbs?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-navy-950 pb-14 pt-28 text-white sm:min-h-[62vh] lg:min-h-[65vh] lg:pb-16 lg:pt-32">
      <Image
        src={asset("/brand/hero-section.jpg")}
        alt=""
        fill
        priority
        className="absolute inset-0 -z-10 object-cover object-center"
        sizes="100vw"
      />

      <Container className="w-full">
        {breadcrumbs && <div className="mb-8 text-sm text-white/55">{breadcrumbs}</div>}

        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="text-balance text-4xl font-semibold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end lg:pb-1">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
            >
              {ctaLabel}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
