import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CircleArrow } from "@/components/ui";
import { asset } from "@/lib/asset";
import type { Service } from "@/lib/services";
import { formatDate, type Article } from "@/lib/insights";

export function ServiceCard({ service, dark = false }: { service: Service; dark?: boolean }) {
  const Icon = service.icon;

  // Dark variant: tall tile with icon at top, title and arrow at the bottom.
  if (dark) {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="group relative isolate flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
      >
        {service.image ? (
          <>
            <Image
              src={asset(service.image)}
              alt=""
              fill
              className="absolute inset-0 -z-20 object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/45 to-navy-950/25" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 -z-20 bg-brand-gradient-br" />
            <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
            <div className="absolute inset-0 -z-10 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />
          </>
        )}

        <div className="flex size-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm">
          <Icon className="size-6" strokeWidth={1.5} aria-hidden />
        </div>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold uppercase leading-tight tracking-tight">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">{service.summary}</p>
          </div>
          <CircleArrow />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white text-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10"
    >
      {service.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={asset(service.image)}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-8">
        <div className="flex items-start justify-between">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon className="size-7" strokeWidth={1.5} aria-hidden />
          </div>
          <ArrowUpRight
            className="size-5 text-ink/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </div>
        <h3 className="mt-8 text-xl font-semibold uppercase leading-tight tracking-tight">{service.title}</h3>
        <p className="mt-4 leading-relaxed text-muted">{service.summary}</p>
      </div>
    </Link>
  );
}

export function InsightCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10"
    >
      <div className="flex flex-1 flex-col p-8">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand">
          <span>{article.category}</span>
          <span className="size-1 rounded-full bg-ink/25" aria-hidden />
          <span className="text-muted">{article.readTime}</span>
        </div>
        <h3 className="mt-5 text-xl font-semibold uppercase leading-tight tracking-tight group-hover:text-brand">
          {article.title}
        </h3>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{article.excerpt}</p>
        <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6 text-sm">
          <time dateTime={article.date} className="text-muted">
            {formatDate(article.date)}
          </time>
          <span className="inline-flex items-center gap-1 font-semibold text-ink">
            Read <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
