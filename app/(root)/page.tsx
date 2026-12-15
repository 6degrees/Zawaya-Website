"use client";

import { useEffect } from "react";
import { defaultLocale } from "@/lib/i18n";

/** Static-export friendly redirect to the default locale. */
export default function Root() {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  const href = `${base}/${defaultLocale}/`;

  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return (
    <p className="p-8 text-ink">
      <a href={href} className="underline">
        Continue to Zawaya Advisory
      </a>
    </p>
  );
}
