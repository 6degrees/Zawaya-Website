"use client";

import Link from "next/link";
import { locales, localePath } from "@/lib/i18n";
import { useLocale } from "@/components/LocaleProvider";

const labels: Record<(typeof locales)[number], string> = {
  en: "EN",
  ar: "ع",
};

export default function LanguageSwitcher() {
  const { locale, path } = useLocale();

  return (
    <div
      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
      role="navigation"
      aria-label="Language"
    >
      {locales.map((lang, index) => (
        <span key={lang} className="flex items-center gap-1.5">
          {index > 0 && <span className="text-white/35" aria-hidden>|</span>}
          <Link
            href={localePath(lang, path)}
            className={`rounded px-1.5 py-0.5 transition-colors ${
              lang === locale ? "text-white" : "text-white/50 hover:text-white"
            }`}
            aria-current={lang === locale ? "page" : undefined}
            hrefLang={lang}
          >
            {labels[lang]}
          </Link>
        </span>
      ))}
    </div>
  );
}