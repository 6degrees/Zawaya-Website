"use client";

import { useLayoutEffect } from "react";
import { localeDir, type Locale } from "@/lib/i18n";

export default function HtmlAttributes({ locale }: { locale: Locale }) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = localeDir(locale);
    document.body.classList.toggle("font-arabic", locale === "ar");
    document.body.classList.toggle("font-sans", locale !== "ar");
  }, [locale]);

  return null;
}