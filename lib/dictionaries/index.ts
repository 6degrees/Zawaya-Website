import { defaultLocale, type Locale } from "@/lib/i18n";
import { dictionary as ar } from "./ar";
import { dictionary as en } from "./en";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ar,
};

/** Synchronous lookup for client components and shared helpers. */
export function getDictionarySync(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Async lookup matching the usual Next.js dictionary pattern. */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return getDictionarySync(locale);
}

export type { ArticleCopy, ArticleSlug, Dictionary, ServiceCopy, ServiceSlug } from "./types";
