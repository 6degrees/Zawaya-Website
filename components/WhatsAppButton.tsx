"use client";

import { useLocale } from "@/components/LocaleProvider";
import { site } from "@/lib/site";

/** Floating WhatsApp button shown on every page, linked to Zawaya's business number. */
export default function WhatsAppButton() {
  const { dict } = useLocale();
  const copy = dict.extra.whatsapp;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(copy.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.label}
      title={copy.label}
      className="fixed bottom-5 end-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-8 sm:end-8"
    >
      <svg viewBox="0 0 32 32" className="size-7" fill="currentColor" aria-hidden>
        <path d="M16.04 3C8.9 3 3.1 8.78 3.1 15.9c0 2.28.6 4.5 1.74 6.46L3 29l6.82-1.78a12.93 12.93 0 0 0 6.21 1.58h.01c7.13 0 12.94-5.78 12.94-12.9C28.98 8.78 23.17 3 16.04 3Zm0 23.62h-.01c-1.93 0-3.82-.52-5.47-1.5l-.39-.23-4.05 1.06 1.08-3.94-.25-.4a10.67 10.67 0 0 1-1.65-5.7c0-5.92 4.83-10.73 10.75-10.73 2.87 0 5.57 1.12 7.6 3.15a10.65 10.65 0 0 1 3.14 7.59c0 5.92-4.83 10.7-10.75 10.7Zm5.9-8.02c-.32-.16-1.91-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.8-2.22-.18-.32-.02-.5.15-.66.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.22.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.22 2.26 3.44 5.47 4.82.76.33 1.36.53 1.83.68.77.24 1.47.2 2.02.12.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.62-.37Z" />
      </svg>
    </a>
  );
}
