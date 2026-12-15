"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useLocale } from "@/components/LocaleProvider";
import { ButtonLink } from "@/components/ui";
import { consultationHref, localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Footer() {
  const { locale, dict } = useLocale();
  const year = new Date().getFullYear();
  const f = dict.footer;
  const links = f.links;

  const footerColumns = [
    {
      title: f.company,
      links: [
        { label: links.about, href: localePath(locale, "/about") },
        { label: links.approach, href: localePath(locale, "/about#approach") },
        { label: links.whyZawaya, href: localePath(locale, "/about#why-zawaya") },
      ],
    },
    {
      title: f.services,
      links: [
        { label: links.familyBusinessGovernance, href: localePath(locale, "/services/family-business-governance") },
        { label: links.nextGenerationTraining, href: localePath(locale, "/services/next-generation-training") },
        { label: links.hrConsulting, href: localePath(locale, "/services/hr-consulting") },
        { label: links.strategicDevelopment, href: localePath(locale, "/services/strategic-development") },
        { label: links.digitalTransformation, href: localePath(locale, "/services/digital-transformation") },
      ],
    },
    {
      title: f.programs,
      links: [
        { label: links.futureLeadership, href: localePath(locale, "/future-leadership") },
        { label: dict.extra.footer.packages, href: localePath(locale, "/packages") },
        { label: dict.extra.footer.selfAssessment, href: localePath(locale, "/self-assessment") },
      ],
    },
    {
      title: f.resources,
      links: [
        { label: dict.extra.footer.insightsHub, href: localePath(locale, "/insights") },
        { label: links.articles, href: localePath(locale, "/insights#articles") },
        { label: links.reports, href: localePath(locale, "/insights#reports") },
      ],
    },
    {
      title: f.contact,
      links: [
        { label: site.email, href: `mailto:${site.email}` },
        { label: site.phone, href: `tel:${site.phoneHref}` },
        { label: dict.site.location, href: localePath(locale, "/contact#location") },
      ],
    },
  ];

  const social = [
    { label: f.social.linkedin, href: site.social[0]?.href ?? "#" },
    { label: f.social.x, href: site.social[1]?.href ?? "#" },
    { label: f.social.instagram, href: site.social[2]?.href ?? "#" },
  ];

  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto w-full max-w-[110rem] px-6 sm:px-8 pb-10 pt-20 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Logo />
            <p className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-3xl">
              {dict.site.tagline}
            </p>
            <p className="mt-4 text-white/65">{dict.site.description}</p>
          </div>
          <ButtonLink href={consultationHref(locale)} arrow>
            {dict.common.bookConsultation}
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-3 lg:grid-cols-5">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
                {column.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm leading-relaxed text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {dict.site.name}. {dict.site.legalName} · {dict.site.unifiedNationalLabel}{" "}
            {site.unifiedNationalNumber}. {dict.site.location}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href={localePath(locale, "/privacy-policy")} className="transition-colors hover:text-white">
              {dict.common.privacyPolicy}
            </Link>
            <Link href={localePath(locale, "/terms")} className="transition-colors hover:text-white">
              {dict.extra.footer.terms}
            </Link>
            <Link href={localePath(locale, "/cookie-policy")} className="transition-colors hover:text-white">
              {dict.extra.footer.cookies}
            </Link>
            {social.map((s) => (
              <a key={s.label} href={s.href} className="transition-colors hover:text-white" target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}