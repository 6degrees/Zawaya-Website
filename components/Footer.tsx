import Link from "next/link";
import Logo from "@/components/Logo";
import { ButtonLink } from "@/components/ui";
import { consultationHref, footerColumns, site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto w-full max-w-[110rem] px-6 sm:px-8 pb-10 pt-20 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Logo />
            <p className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-3xl">
              {site.tagline}
            </p>
            <p className="mt-4 text-white/65">{site.description}</p>
          </div>
          <ButtonLink href={consultationHref} arrow>
            Book a consultation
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
                  <li key={link.label}>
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
            © {year} {site.name}. {site.legalName} · Unified National No. {site.unifiedNationalNumber}. {site.location}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            {site.social.map((s) => (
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
