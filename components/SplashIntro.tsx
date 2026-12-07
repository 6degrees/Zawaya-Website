"use client";

import { useEffect, useState } from "react";

type Phase = "boot" | "fill" | "exit" | "done";

/**
 * Minimal opening splash: white screen, small center chevron fills
 * with the brand gradient, then fades into the site.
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers = [
      window.setTimeout(() => setPhase("fill"), 80),
      window.setTimeout(() => setPhase("exit"), 1400),
      window.setTimeout(() => {
        try {
          sessionStorage.setItem("zawaya-splash", "1");
        } catch {
          // ignore
        }
        document.body.style.overflow = prevOverflow;
        setPhase("done");
      }, 2000),
    ];

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!mounted || phase === "done") return null;

  const filling = phase === "fill" || phase === "exit";
  const exiting = phase === "exit";

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-white transition-opacity duration-500 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden
    >
      <span
        className={`splash-chevron-fill ${filling ? "is-filled" : ""}`}
      />
    </div>
  );
}
