"use client";

import { useEffect, useState } from "react";

type Phase = "boot" | "fill" | "hold" | "exit" | "done";

/**
 * Minimal opening splash: white screen, small center chevron fills
 * with the brand gradient, then crossfades smoothly into the site.
 */
export default function SplashIntro() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (sessionStorage.getItem("zawaya-splash") === "1") {
        setPhase("done");
        return;
      }
    } catch {
      // ignore
    }

    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.classList.add("splash-pending");

    const timers = [
      window.setTimeout(() => setPhase("fill"), 100),
      window.setTimeout(() => setPhase("hold"), 1300),
      window.setTimeout(() => {
        setPhase("exit");
        root.classList.remove("splash-pending");
        root.classList.add("splash-leaving");
      }, 1700),
      window.setTimeout(() => {
        try {
          sessionStorage.setItem("zawaya-splash", "1");
        } catch {
          // ignore
        }
        document.body.style.overflow = prevOverflow;
        root.classList.remove("splash-leaving");
        setPhase("done");
      }, 3000),
    ];

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
      root.classList.remove("splash-pending", "splash-leaving");
    };
  }, []);

  if (!mounted || phase === "done") return null;

  const filling = phase === "fill" || phase === "hold" || phase === "exit";
  const exiting = phase === "exit";

  return (
    <div
      data-splash
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-white ${
        exiting ? "splash-overlay-exit pointer-events-none" : "opacity-100"
      }`}
      aria-hidden
    >
      <span
        className={`splash-chevron-fill ${filling ? "is-filled" : ""} ${
          exiting ? "is-exiting" : ""
        }`}
      />
    </div>
  );
}
