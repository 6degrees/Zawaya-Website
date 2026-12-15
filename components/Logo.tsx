"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";
import { asset } from "@/lib/asset";
import { localePath } from "@/lib/i18n";

type LogoVariant = "white" | "color" | "navy";

const logos: Record<LogoVariant, { src: string; width: number; height: number }> = {
  white: { src: "/brand/logo-white.png", width: 640, height: 620 },
  color: { src: "/brand/logo-color.png", width: 640, height: 620 },
  navy: { src: "/brand/logo-navy.png", width: 640, height: 580 },
};

export default function Logo({
  className = "",
  variant = "white",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  const { locale, dict } = useLocale();
  const logo = logos[variant];
  const homeLabel = dict.common.logoHome.replace("{name}", dict.site.name);

  return (
    <Link href={localePath(locale, "/")} className={`inline-block shrink-0 ${className}`} aria-label={homeLabel}>
      <Image
        src={asset(logo.src)}
        alt={dict.site.name}
        width={logo.width}
        height={logo.height}
        className="h-9 w-auto sm:h-10"
        priority
      />
    </Link>
  );
}