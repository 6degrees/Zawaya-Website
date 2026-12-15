export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Prefix a site path with the active locale. Keeps query strings and hashes. */
export function localePath(locale: Locale, path = "/"): string {
  const [pathname = "/", hash = ""] = path.split("#");
  const [base = "/", query = ""] = pathname.split("?");
  const clean = base === "/" ? "" : base.replace(/\/$/, "");
  const localized = `/${locale}${clean}/`;
  return `${localized}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

export function stripLocale(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && isLocale(parts[0])) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}/` : "/";
  }
  return pathname.endsWith("/") || pathname === "" ? pathname || "/" : `${pathname}/`;
}

export function consultationHref(locale: Locale) {
  return localePath(locale, "/contact?request=consultation");
}
