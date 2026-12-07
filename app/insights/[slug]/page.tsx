import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, ChevronRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { InsightCard } from "@/components/cards";
import Visual from "@/components/Visual";
import { Container, Section, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";
import { articles, formatDate, getArticle } from "@/lib/insights";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      {/* Article header */}
      <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-navy-950 pb-14 pt-28 text-white sm:min-h-[62vh] lg:min-h-[65vh] lg:pb-16 lg:pt-32">
        <Image
          src={asset("/brand/hero-section.jpg")}
          alt=""
          fill
          priority
          className="absolute inset-0 -z-10 object-cover object-center"
          sizes="100vw"
        />
        <Container>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/55">
            <Link href="/insights" className="hover:text-white">Insights</Link>
            <ChevronRight className="size-4" aria-hidden />
            <span className="text-white/80">{article.category}</span>
          </nav>
          <div className="mx-auto mt-10 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">{article.category}</p>
            <h1 className="mt-5 text-balance text-4xl font-semibold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/70">{article.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/55">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="size-1 rounded-full bg-white/30" aria-hidden />
              <span>{article.readTime}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Cover image */}
      <section className="bg-white">
        <Container className="-mt-10">
          <div className="mx-auto max-w-5xl">
            <Visual icon={BookOpen} label={article.title} className="aspect-[16/7] w-full shadow-2xl shadow-navy-950/30" size="lg" />
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <article className="mx-auto max-w-2xl">
            {article.body.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="mt-14 text-2xl font-semibold uppercase leading-tight tracking-tight first:mt-0">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="mt-6 space-y-3 text-lg leading-relaxed text-muted">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-3 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="mt-6 text-lg leading-relaxed text-muted first:mt-0">
                  {block.text}
                </p>
              );
            })}

            <div className="mt-14 rounded-2xl border-l-4 border-brand bg-paper p-8">
              <p className="text-lg font-semibold leading-snug">
                Want to apply these ideas to your own business?
              </p>
              <Link href="/contact?request=consultation" className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline">
                Book an initial consultation →
              </Link>
            </div>
          </article>
        </Container>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="paper">
          <SectionHeading eyebrow="Keep reading" title="Related articles" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {related.map((item) => (
              <InsightCard key={item.slug} article={item} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
