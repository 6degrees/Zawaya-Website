import type { Metadata } from "next";
import {
  Award,
  Eye,
  Gem,
  Heart,
  Layers,
  Scale,
  Target,
  Telescope,
  Users,
  type LucideIcon,
} from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Visual from "@/components/Visual";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { consultationHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Zawaya is a Saudi management consultancy helping family businesses become professionally governed institutions while preserving their values and legacy.",
};

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Heart, title: "Respect for heritage", text: "We honour the story, values and people that built the business." },
  { icon: Scale, title: "Integrity and confidentiality", text: "Trust is earned through discretion, honesty and fairness." },
  { icon: Layers, title: "Clarity over complexity", text: "We design frameworks that people can understand and use." },
  { icon: Users, title: "Human-centered change", text: "Lasting change happens when the people involved own it." },
  { icon: Award, title: "Excellence in delivery", text: "Rigorous analysis, disciplined execution and high standards." },
  { icon: Eye, title: "Long-term thinking", text: "We measure success by what endures beyond our engagement." },
];

const approach = [
  { step: "01", title: "Listen", text: "We begin with conversations: with the family, owners, board and key leaders, to understand both the business and the people behind it." },
  { step: "02", title: "Diagnose", text: "We assess governance, strategy, structure, people and operations, and identify the gaps that matter most." },
  { step: "03", title: "Design", text: "We co-create the frameworks, roles, policies and roadmap, so the solution fits your context rather than a template." },
  { step: "04", title: "Institutionalize", text: "We embed the change through training, clear ownership and regular review, so the institution sustains itself." },
];

const leadership = [
  { role: "Managing Partner", focus: "Family enterprise strategy and governance" },
  { role: "Partner, Governance & Leadership", focus: "Board structures, succession and future leadership" },
  { role: "Partner, Operations & Transformation", focus: "Operating model, people systems and digital change" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Zawaya"
        title="Honouring the past. Building what comes next."
        description="Zawaya is a specialized management consultancy for Saudi family businesses and growing companies. We help leaders turn heritage into institutions that can thrive across generations."
        actions={<ButtonLink href={consultationHref} arrow>Book an Initial Consultation</ButtonLink>}
        aside={<Visual icon={Gem} label="About Zawaya" className="aspect-[4/5] w-full" size="lg" />}
      />

      {/* Introduction */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Introduction" title="Who we are" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p>
              Zawaya is built on a simple observation: the businesses that matter most to Saudi families are often the
              ones that are hardest to professionalize. They are built on trust, personal relationships and deep
              loyalty, qualities that cannot be replaced by an org chart alone.
            </p>
            <p>
              Our role is to help them add structure without losing soul. We bring governance, strategic discipline and
              operational rigour, always shaped by the family&apos;s values and the realities of the Saudi market.
            </p>
            <p>
              We work with family businesses, boards and executives, SMEs and growing companies, and with the
              next-generation leaders who will carry them forward.
            </p>
          </div>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section tone="navy">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Telescope className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Vision</h2>
            <p className="mt-5 text-2xl font-semibold uppercase leading-snug tracking-tight sm:text-3xl">
              To be the trusted partner that helps Saudi family enterprises become enduring, professionally governed
              institutions.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-navy-800/50 p-10 lg:p-14">
            <Target className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Mission</h2>
            <p className="mt-5 text-2xl font-semibold uppercase leading-snug tracking-tight sm:text-3xl">
              To transform emotion-led businesses into institutions through governance, strategy, organization, people
              and operations, designed around each family&apos;s values.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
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

      {/* Approach */}
      <Section tone="white" id="approach">
        <SectionHeading
          eyebrow="Our approach"
          title="Four stages from conversation to institution"
          description="Every engagement follows the same disciplined path, adapted to your scope, pace and readiness."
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

      {/* Leadership */}
      <Section tone="paper" id="leadership">
        <SectionHeading
          eyebrow="Leadership"
          title="The people behind Zawaya"
          description="Experienced partners who combine family enterprise understanding with institutional discipline."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {leadership.map((person) => (
            <div key={person.role} className="flex flex-col rounded-3xl bg-white p-8 shadow-sm">
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-navy-900 text-white/30">
                <Users className="size-16" strokeWidth={1} aria-hidden />
              </div>
              <h3 className="mt-6 text-lg font-semibold uppercase tracking-tight">{person.role}</h3>
              <p className="mt-2 text-muted">{person.focus}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-ink/40">Profile coming soon</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}