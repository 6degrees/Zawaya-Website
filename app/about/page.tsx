import type { Metadata } from "next";
import { Award, Handshake, Heart, Lightbulb, ShieldCheck, Target, Telescope, Users } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Zawaya is a Saudi firm specializing in family business governance and preparing the next generation for leadership.",
};

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "We work with honesty, discretion and professional neutrality." },
  { icon: Award, title: "Professionalism", text: "Rigorous work and high standards at every stage." },
  { icon: Lightbulb, title: "Innovation", text: "Practical solutions shaped for each family's context." },
  { icon: Handshake, title: "Client Partnership", text: "We work alongside the family through implementation." },
  { icon: Heart, title: "Sustainability", text: "We measure success by what endures across generations." },
];

const approach = [
  { step: "01", title: "Initial assessment", text: "Individual interviews and personal assessments." },
  { step: "02", title: "Program design", text: "Tailored to each family's needs." },
  { step: "03", title: "Implementation", text: "Training sessions, workshops and one-to-one coaching." },
  { step: "04", title: "Evaluation and follow-up", text: "Measuring progress and reporting to the family." },
];

const why = [
  { title: "Deep Specialization", text: "We focus on Saudi and Gulf family businesses — their governance and succession — not general consulting." },
  { title: "Culture Before Structure", text: "We respect the family's values, hierarchy and privacy; imported templates don't work on their own." },
  { title: "Confidentiality & Neutrality", text: "We maintain complete confidentiality with every family and provide neutral advice." },
  { title: "Implementation Follow-through", text: "A constitution has no value unless the family truly lives it — so we stay with you after delivery until it becomes practice." },
];

const whoWeServe = [
  "Family businesses: companies over 10 years old with traditional or semi-family management",
  "Second- and third-generation family members",
  "Individuals preparing to take on future leadership roles",
  "Small and medium-sized and growing companies",
  "Semi-government entities, universities, training centers and chambers of commerce",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Expertise from within the family… advice with an institutional eye"
        description="Zawaya Management Consulting is a Saudi firm specializing in family business governance and preparing the next generation for leadership."
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Founder" title="From within the family" />
          </div>
          <blockquote className="lg:col-span-6 lg:col-start-7">
            <p className="text-2xl font-semibold leading-snug tracking-tight">
              “I grew up in a Saudi family business, and I saw how family ties can be its greatest source of strength —
              and how they can turn into its greatest risk when ownership and management overlap without clear rules.”
            </p>
            <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-muted">
              Dr. Basma Sulaiman Al-Zamil — Founder
            </footer>
          </blockquote>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Introduction" title="Who we are" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p>
              Zawaya Management Consulting is a Saudi firm specializing in family business governance and preparing the
              next generation for leadership. We help families build the structures and systems that move their
              businesses to institutional management, in line with global best practice and the Kingdom&apos;s Vision 2030.
            </p>
            <p>
              <strong className="text-ink">What we&apos;ve seen.</strong> Capable families losing value through unresolved
              disputes, unclear roles, and leadership transitions that were never planned.
            </p>
            <p>
              <strong className="text-ink">The difficult balance.</strong> The family wants to stay united and preserve
              its values, while growth demands professional, institutional decisions.
            </p>
            <p>
              <strong className="text-ink">Why Zawaya was founded.</strong> To move family businesses from management by
              emotion to institutional governance — without losing their family spirit.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Telescope className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Vision</h2>
            <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              To work hand in hand with business families to build institutional family businesses that endure across
              generations — united in their values, firmly grounded in their governance.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Target className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Mission</h2>
            <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              We guide family businesses in building practical governance that defines the relationship between family,
              ownership and management, and we prepare the next generation for responsible leadership — through neutral
              solutions that respect each family&apos;s privacy and become daily practice.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Core values" title="What guides our work" />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl bg-white p-8 shadow-sm">
              <v.icon className="size-7 text-brand" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" id="why-zawaya">
        <SectionHeading
          eyebrow="Why Zawaya"
          title="Specialists who understand our culture — and stay with you through implementation"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {why.map((item) => (
            <div key={item.title} className="rounded-3xl border border-ink/10 p-8">
              <h3 className="text-xl font-semibold uppercase tracking-tight">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" id="approach">
        <SectionHeading
          eyebrow="Our approach"
          title="From assessment to follow-up"
          description="Every engagement follows a path adapted to the family."
        />
        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <li key={a.step} className="relative border-t-2 border-brand pt-8">
              <span className="text-sm font-semibold text-brand">{a.step}</span>
              <h3 className="mt-4 text-2xl font-semibold uppercase tracking-tight">{a.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Who we serve" title="Families, next-generation leaders and growing organizations" />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {whoWeServe.map((item) => (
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
