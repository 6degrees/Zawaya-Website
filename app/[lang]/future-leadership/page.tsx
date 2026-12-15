import type { Metadata } from "next";
import {
  BookOpen,
  Compass,
  GraduationCap,
  Handshake,
  Heart,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref, localePath } from "@/lib/i18n";

const whyIcons: LucideIcon[] = [Route, Heart, Compass];
const trackIcons: LucideIcon[] = [Users, Compass, Handshake, BookOpen, Users, Heart, GraduationCap];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.futureLeadership.meta.title, description: dict.futureLeadership.meta.description };
}

export default async function FutureLeadershipPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const page = dict.futureLeadership;

  return (
    <>
      <PageHero
        title={page.hero.title}
        description={page.hero.description}
        ctaHref={consultationHref(lang)}
        ctaLabel={dict.common.talkToUs}
      />

      <Section tone="white">
        <SectionHeading eyebrow={page.why.eyebrow} title={page.why.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {page.why.items.map((item, i) => {
            const Icon = whyIcons[i] ?? Route;
            return (
              <div key={item.title} className="rounded-3xl border border-ink/10 p-8">
                <Icon className="size-8 text-brand" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-xl font-semibold uppercase tracking-tight">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="paper" id="overview">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={page.overview.eyebrow} title={page.overview.title} />
            <p className="mt-8 text-lg leading-relaxed text-muted">{page.overview.body}</p>
          </div>
          <div className="rounded-3xl bg-white p-10 shadow-sm lg:col-span-5 lg:col-start-8">
            <GraduationCap className="size-8 text-brand" strokeWidth={1.5} aria-hidden />
            <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{page.overview.audienceTitle}</h3>
            <ul className="mt-6 space-y-4">
              {page.overview.audience.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="navy" id="stages" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading tone="navy" eyebrow={page.stages.eyebrow} title={page.stages.title} />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dict.stages.map((stage, i) => (
              <li key={stage.title} className="flex flex-col rounded-3xl border border-white/10 bg-navy-800/50 p-8">
                <span className="text-sm font-semibold text-brand-300">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-tight">{stage.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="paper" id="readiness">
        <SectionHeading eyebrow={dict.extra.readiness.eyebrow} title={dict.extra.readiness.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {dict.extra.readiness.items.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
              <h3 className="text-2xl font-semibold uppercase leading-tight tracking-tight">{item.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-3xl border-s-4 border-brand ps-6 text-xl font-medium leading-snug">
          {dict.extra.readiness.note}
        </p>
      </Section>

      <Section tone="white" id="tracks">
        <SectionHeading eyebrow={page.tracks.eyebrow} title={page.tracks.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {page.tracks.items.map((track, i) => {
            const Icon = trackIcons[i] ?? Users;
            return (
              <div key={track.title} className="flex gap-6 rounded-3xl bg-paper p-8">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                </div>
                <div>
                  <h3 className="text-xl font-semibold uppercase tracking-tight">{track.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{track.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow={page.formats.eyebrow} title={page.formats.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {page.formats.items.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" id="advisory">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={page.supporting.eyebrow} title={page.supporting.title} />
            <ul className="mt-8 space-y-4">
              {page.supporting.items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={localePath(lang, "/contact")} variant="outline" arrow className="mt-10">
              {page.supporting.cta}
            </ButtonLink>
          </div>
          <div className="lg:col-span-6">
            <Visual icon={Users} label={page.supporting.visualLabel} className="aspect-[4/3] w-full" />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow={page.workshops.eyebrow}
          title={page.workshops.title}
          description={page.workshops.description}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {page.workshops.items.map((item) => (
            <li key={item} className="rounded-2xl bg-white px-6 py-5 font-semibold shadow-sm">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={page.cta.title} description={page.cta.description} />
    </>
  );
}