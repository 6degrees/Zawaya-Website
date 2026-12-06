import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

type LogoVariant = "white" | "color" | "navy";

// Brand lockup only: mark above wordmark. Never side-by-side.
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
  const logo = logos[variant];

  return (
    <Link href="/" className={`inline-block shrink-0 ${className}`} aria-label={`${site.name} home`}>
      <Image
        src={asset(logo.src)}
        alt={site.name}
        width={logo.width}
        height={logo.height}
        className="h-9 w-auto sm:h-10"
        priority
      />
    </Link>
  );
}
