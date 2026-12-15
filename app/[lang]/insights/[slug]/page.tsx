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
import { mergeArticle } from "@/lib/localize";
import { getPageDictionary } from "@/lib/page-lang";
import { consultationHref, localePath, locales } from "@/lib/i18n";
import { articles, formatDate, getArticle } from "@/lib/insights";

export function generateStaticParams() {
  return locales.flatMap((lang) => articles.map((article) => ({ lang, slug: article.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const { dict } = await getPageDictionary(Promise.resolve({ lang }));
  const article = getArticle(slug);
  if (!article) return {};
  const localized = mergeArticle(article, dict);
  return { title: localized.title, description: localized.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const { lang, dict } = await getPageDictionary(Promise.resolve({ lang: rawLang }));
  const base = getArticle(slug);
  if (!base) notFound();

  const article = mergeArticle(base, dict);
  const articleCopy = dict.insights.article;

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3)
    .map((a) => mergeArticle(a, dict));

  return (
    <>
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
          <nav aria-label={dict.common.breadcrumb} className="flex flex-wrap items-center gap-2 text-sm text-white/55">
            <Link href={localePath(lang, "/insights")} className="hover:text-white">
              {dict.nav.insights}
            </Link>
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
              <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              <span className="size-1 rounded-full bg-white/30" aria-hidden />
              <span>{article.readTime}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="-mt-10">
          <div className="mx-auto max-w-5xl">
            <Visual icon={BookOpen} label={article.title} className="aspect-[16/7] w-full shadow-2xl shadow-navy-950/30" size="lg" />
          </div>
        </Container>
      </section>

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
              <p className="text-lg font-semibold leading-snug">{articleCopy.applyTitle}</p>
              <Link
                href={consultationHref(lang)}
                className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline"
              >
                {articleCopy.applyCta}
              </Link>
            </div>
          </article>
        </Container>
      </section>

      {related.length > 0 && (
        <Section tone="paper">
          <SectionHeading eyebrow={articleCopy.relatedEyebrow} title={articleCopy.relatedTitle} />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {related.map((item) => (
              <InsightCard
                key={item.slug}
                article={item}
                href={localePath(lang, `/insights/${item.slug}`)}
                readLabel={dict.common.read}
                locale={lang}
              />
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}