"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui";

const steps = [
  {
    id: "introduction",
    title: "Introduction",
    text: "Seminars, thought-leadership content, and referrals from chambers of commerce, lawyers and auditors.",
    tone: "mist",
  },
  {
    id: "interest",
    title: "Interest",
    text: "The family or founder asks: how do we develop our governance?",
    tone: "navy",
  },
  {
    id: "diagnostic",
    title: "Diagnostic Session",
    text: "A diagnostic session and a brief findings report.",
    tone: "teal",
  },
  {
    id: "consulting",
    title: "Consulting Project",
    text: "Designing and implementing governance, structure and strategy.",
    tone: "ink",
  },
  {
    id: "partner",
    title: "Long-term Partner",
    text: "Annual contracts and seats on advisory boards.",
    tone: "gradient",
  },
] as const;

const toneClass: Record<(typeof steps)[number]["tone"], string> = {
  mist: "bg-white text-navy-900",
  navy: "bg-brand/20 text-white ring-1 ring-brand/40",
  ink: "bg-white/10 text-white ring-1 ring-white/20",
  teal: "bg-brand text-white",
  gradient: "bg-brand-gradient text-white",
};

function Step({
  title,
  text,
  tone,
  visible,
}: {
  title: string;
  text: string;
  tone: (typeof steps)[number]["tone"];
  visible: boolean;
}) {
  return (
    <div
      className={`flex min-w-[9.5rem] flex-1 flex-col items-center text-center transition-all duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <span
        className={`inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium tracking-tight ${toneClass[tone]}`}
      >
        {title}
      </span>
      <p className="mt-3 max-w-[12.5rem] text-sm leading-relaxed text-white/65">{text}</p>
    </div>
  );
}

function Connector({ visible }: { visible: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-[1.15rem] flex shrink-0 items-center text-white/50 transition-all duration-500 ease-out ${
        visible ? "w-8 opacity-100 sm:w-12 lg:w-16" : "w-8 opacity-0 sm:w-12 lg:w-16"
      }`}
    >
      <span className={`h-px bg-current transition-all duration-500 ${visible ? "w-full" : "w-0"}`} />
      <span
        className={`-ml-px border-y-[5px] border-l-[8px] border-y-transparent border-l-current transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}

export default function HowWeWorkFlow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const collapsedRef = useRef(false);
  const [revealed, setRevealed] = useState(1);
  const [exitY, setExitY] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const update = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();

      if (rect.bottom < 0) {
        if (!collapsedRef.current) {
          const before = track.offsetHeight;
          collapsedRef.current = true;
          setCollapsed(true);
          setRevealed(steps.length);
          setExitY(0);
          requestAnimationFrame(() => {
            const after = trackRef.current?.offsetHeight ?? before;
            window.scrollBy(0, after - before);
          });
        }
        return;
      }

      if (collapsedRef.current && rect.top > window.innerHeight) {
        const before = track.offsetHeight;
        collapsedRef.current = false;
        setCollapsed(false);
        requestAnimationFrame(() => {
          const after = trackRef.current?.offsetHeight ?? before;
          window.scrollBy(0, after - before);
        });
        return;
      }

      if (collapsedRef.current) {
        setRevealed(steps.length);
        setExitY(0);
        return;
      }

      const total = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = scrolled / total;
      const revealProgress = Math.min(progress / 0.78, 1);
      setRevealed(progress <= 0 ? 1 : Math.min(steps.length, Math.max(1, Math.ceil(revealProgress * steps.length))));
      const exitProgress = Math.max(0, (progress - 0.78) / 0.22);
      setExitY(-exitProgress * Math.min(window.innerHeight * 0.42, 320));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduceMotion]);

  const pinned = !reduceMotion && !collapsed;
  const shown = reduceMotion || collapsed ? steps.length : revealed;

  return (
    <div ref={trackRef} className={`relative ${pinned ? "h-[280vh]" : "py-24 lg:py-32"}`}>
      <div className={pinned ? "sticky top-0 flex min-h-svh items-center" : ""}>
        <div
          className="w-full will-change-transform"
          style={{
            transform: `translateY(${pinned ? exitY : 0}px)`,
            transition: "transform 180ms ease-out",
          }}
        >
          <SectionHeading
            tone="navy"
            eyebrow="How we work"
            title="From the first conversation to a long-term partnership"
          />
          <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-navy-900 px-4 py-12 sm:px-8 lg:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(rgb(255 255 255 / 0.12) 1.1px, transparent 1.1px)",
                backgroundSize: "16px 16px",
              }}
            />

            <ol className="relative flex items-start gap-2 overflow-x-auto pb-2 lg:gap-3">
              {steps.map((step, index) => (
                <li key={step.id} className="contents">
                  <Step {...step} visible={index < shown} />
                  {index < steps.length - 1 && <Connector visible={index < shown - 1} />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
