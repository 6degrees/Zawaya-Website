"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";
import { BrandChevron, ButtonLink, Container } from "@/components/ui";
import { consultationHref, localePath } from "@/lib/i18n";

export default function CtaBand({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const { locale, dict } = useLocale();
  const band = dict.ctaBand;

  return (
    <section className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-16 text-white sm:px-14 lg:py-20">
          <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-balance text-4xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-5xl">
                {title ?? band.title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
                {description ?? band.description}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
              <Link
                href={consultationHref(locale)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-wide text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                {band.bookConsultation}
                <BrandChevron tone="ink" className="h-3.5 w-3.5" />
              </Link>
              <ButtonLink href={localePath(locale, "/contact")} variant="light">
                {band.sendEnquiry}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}