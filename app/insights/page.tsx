import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { InsightCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { Section, SectionHeading } from "@/components/ui";
import { articles, categories, formatDate, reports } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles and reports from Zawaya on family business governance, strategy, leadership, operations and digital transformation.",
};

export default function InsightsPage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const latest = articles.filter((a) => a.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas for family businesses built to last."
        description="Practical thinking on governance, strategy, leadership and operations, written for owners, boards and the leaders who will carry the business forward."
        actions={
          <nav aria-label="On this page" className="flex flex-wrap gap-2">
            {[
              { label: "Articles", href: "#articles" },
              { label: "Reports", href: "#reports" },
            ].map((link) => (
              <a key={link.href} href={link.href} className="rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-white/80 transition-colors hover:border-white hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        }
      />

      {/* Featured article */}
      <Section tone="white">
        <Link
          href={`/insights/${featured.slug}`}
          className="group grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10 lg:grid-cols-12"
        >
          <Visual icon={Download} label={featured.title} rounded="rounded-none" className="min-h-72 lg:col-span-5" size="lg" />
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Featured · {featured.category}
            </p>
            <h2 className="mt-5 text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl group-hover:text-brand">
              {featured.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{featured.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span className="size-1 rounded-full bg-ink/25" aria-hidden />
              <span>{featured.readTime}</span>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 font-semibold text-ink">
              Read article <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>
      </Section>

      {/* Topics */}
      <Section tone="paper" className="py-14 lg:py-16">
        <div className="flex flex-wrap items-center gap-3">
          <span className="mr-2 text-sm font-semibold uppercase tracking-[0.15em] text-muted">Topics</span>
          {categories.map((category) => {
            const count = articles.filter((a) => a.category === category).length;
            return (
              <span key={category} className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-2 text-sm font-semibold">
                {category}
                <span className="text-xs text-muted">{count}</span>
              </span>
            );
          })}
        </div>
      </Section>

      {/* Latest articles */}
      <Section tone="white" id="articles">
        <SectionHeading eyebrow="Latest articles" title="From the journal" />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => (
            <InsightCard key={article.slug} article={article} />
          ))}
        </div>
      </Section>

      {/* Reports */}
      <Section tone="navy" id="reports" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <SectionHeading
            tone="navy"
            eyebrow="Reports"
            title="Practical tools to start with"
            description="Structured guides you can use with your leadership team. Request a copy and we will share it directly."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {reports.map((report) => (
              <div key={report.title} className="flex flex-col rounded-3xl border border-white/10 bg-navy-800/50 p-8">
                <FileText className="size-8 text-brand-300" strokeWidth={1.5} aria-hidden />
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-brand-300">{report.category}</p>
                <h3 className="mt-3 text-xl font-semibold uppercase leading-tight tracking-tight">{report.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-white/65">{report.description}</p>
                <Link
                  href="/contact?request=enquiry"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-300"
                >
                  Request this report <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
