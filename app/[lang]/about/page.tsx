import type { Metadata } from "next";
import { Award, Handshake, Heart, Lightbulb, ShieldCheck, Target, Telescope, Users } from "lucide-react";
import CredentialsStrip from "@/components/CredentialsStrip";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref } from "@/lib/i18n";

const valueIcons = [ShieldCheck, Award, Lightbulb, Handshake, Heart];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { dict } = await getPageDictionary(params);
  return { title: dict.about.meta.title, description: dict.about.meta.description };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, dict } = await getPageDictionary(params);
  const about = dict.about;

  return (
    <>
      <PageHero
        title={about.hero.title}
        description={about.hero.description}
        ctaHref={consultationHref(lang)}
        ctaLabel={dict.common.talkToUs}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={about.founder.eyebrow} title={about.founder.title} />
          </div>
          <blockquote className="lg:col-span-6 lg:col-start-7">
            <p className="text-2xl font-semibold leading-snug tracking-tight">“{about.founder.quote}”</p>
            <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-muted">
              {about.founder.name} — {about.founder.role}
            </footer>
          </blockquote>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={about.introduction.eyebrow} title={about.introduction.title} />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p>{about.introduction.lead}</p>
            <p>
              <strong className="text-ink">{about.introduction.seenLabel}</strong> {about.introduction.seen}
            </p>
            <p>
              <strong className="text-ink">{about.introduction.balanceLabel}</strong> {about.introduction.balance}
            </p>
            <p>
              <strong className="text-ink">{about.introduction.foundedLabel}</strong> {about.introduction.founded}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Telescope className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
              {about.vision.label}
            </h2>
            <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{about.vision.text}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Target className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
              {about.mission.label}
            </h2>
            <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{about.mission.text}</p>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {about.values.items.map((v, i) => {
            const Icon = valueIcons[i] ?? ShieldCheck;
            return (
              <div key={v.title} className="rounded-3xl bg-white p-8 shadow-sm">
                <Icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="white" id="why-zawaya">
        <SectionHeading eyebrow={about.why.eyebrow} title={about.why.title} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {about.why.items.map((item) => (
            <div key={item.title} className="rounded-3xl border border-ink/10 p-8">
              <h3 className="text-xl font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" id="approach">
        <SectionHeading
          eyebrow={about.approach.eyebrow}
          title={about.approach.title}
          description={about.approach.description}
        />
        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {about.approach.steps.map((a) => (
            <li key={a.step} className="relative border-t-2 border-brand pt-8">
              <span className="text-sm font-semibold text-brand">{a.step}</span>
              <h3 className="mt-4 text-2xl font-semibold uppercase tracking-tight">{a.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CredentialsStrip copy={dict.extra.credentials} variant="section" />

      <Section tone="white">
        <SectionHeading eyebrow={about.whoWeServe.eyebrow} title={about.whoWeServe.title} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {about.whoWeServe.items.map((item) => (
            <li key={item} className="flex gap-3 rounded-2xl border border-ink/10 bg-paper/60 p-6 leading-relaxed">
              <Users className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}