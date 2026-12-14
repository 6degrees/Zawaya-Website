"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { Landmark, Scale, Sparkles, Users, type LucideIcon } from "lucide-react";
import { asset } from "@/lib/asset";

type Challenge = {
  icon: LucideIcon;
  title: string;
  text: string;
  image: string;
};

const challenges: Challenge[] = [
  {
    icon: Users,
    title: "Family disputes",
    text: "Family disputes that affect the stability of the company.",
    image: "/brand/tile-strategy.jpg",
  },
  {
    icon: Landmark,
    title: "No decision rules",
    text: "No governance or rules for decision-making.",
    image: "/brand/tile-governance.jpg",
  },
  {
    icon: Scale,
    title: "Ownership mixed with management",
    text: "Ownership mixed with management.",
    image: "/brand/future-leadership.jpg",
  },
  {
    icon: Sparkles,
    title: "Failed handover",
    text: "Failed leadership handover between generations.",
    image: "/brand/tile-heritage.jpg",
  },
];

// The ring holds three times as many slots as challenges, so every step rotates it by one slot.
// Only the active slot and its two neighbours are shown; the rest are hidden.
const SLOTS = challenges.length * 3;
const STEP = 360 / SLOTS;
const INTERVAL_MS = 5200;
const EASE = "1100ms cubic-bezier(0.65, 0, 0.35, 1)";

// Evenly spaced, thin tick marks in the brand gradient. Only the ticks passing the top of the
// ring get uneven lengths; each tick has a fixed random length it grows or shrinks to there.
// Seeded so server and client render the same.
const TICK_SPACING = 1.5;
const TICK_BASE = 0.55;

function buildTicks() {
  let seed = 7;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const navy = [9, 44, 69];
  const teal = [1, 167, 177];
  const count = Math.round(360 / TICK_SPACING);
  return Array.from({ length: count }, (_, i) => {
    const angle = i * TICK_SPACING;
    const mix = 0.5 + 0.5 * Math.sin((angle * Math.PI) / 180);
    const color = navy.map((c, k) => Math.round(c + (teal[k] - c) * mix)).join(",");
    return { angle, color: `rgb(${color})`, unevenLength: 0.25 + random() ** 1.5 * 0.9 };
  });
}

const TICKS = buildTicks();

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

const mod = (value: number, size: number) => ((value % size) + size) % size;

export default function ChallengesCarousel() {
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => setTick((value) => value + 1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  const active = mod(tick, challenges.length);
  const move = (property: string) => (reduceMotion ? "none" : `${property} ${EASE}`);

  // Shortest way round the ring to bring a slot to the top.
  const goToSlot = (slot: number) => {
    let delta = mod(slot - tick, SLOTS);
    if (delta > SLOTS / 2) delta -= SLOTS;
    setTick((value) => value + delta);
  };

  return (
    <div
      className="relative mt-12 overflow-hidden [--card-h:13rem] [--card-w:10.5rem] [--ring:18rem] sm:[--card-h:16rem] sm:[--card-w:13.5rem] sm:[--ring:34rem] lg:[--card-h:19rem] lg:[--card-w:16.5rem] lg:[--ring:56rem]"
      style={
        {
          "--apex": "calc(var(--card-h) + 2.25rem)",
        } as CSSProperties
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Rotating ring: tick marks, and a card with its icon circle at every slot */}
      <div
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
        }}
      >
        <div
          className="absolute"
          style={{
            top: "var(--apex)",
            left: "50%",
            width: "calc(var(--ring) * 2)",
            height: "calc(var(--ring) * 2)",
            marginLeft: "calc(var(--ring) * -1)",
            transform: `rotate(${-tick * STEP}deg)`,
            transition: move("transform"),
          }}
        >
          <div aria-hidden className="absolute inset-0">
            {TICKS.map((t) => {
              // Angle of this tick on screen (0 = top of the ring), wrapped to -180..180.
              const screen = mod(t.angle - tick * STEP + 180, 360) - 180;
              const closeness = Math.max(0, 1 - Math.abs(screen) / 40);
              const weight = closeness * closeness * (3 - 2 * closeness);
              const length = TICK_BASE + (t.unevenLength - TICK_BASE) * weight;
              return (
                <div key={t.angle} className="absolute inset-0" style={{ transform: `rotate(${t.angle}deg)` }}>
                  <div
                    className="absolute left-1/2 top-0 w-px -translate-x-1/2"
                    style={{
                      height: "calc(var(--ring) * 0.04)",
                      backgroundColor: t.color,
                      opacity: 0.8,
                      transformOrigin: "50% 0",
                      transform: `scaleY(${length.toFixed(3)})`,
                      transition: move("transform"),
                    }}
                  />
                </div>
              );
            })}
          </div>

          {Array.from({ length: SLOTS }, (_, slot) => {
            const challenge = challenges[slot % challenges.length];
            const Icon = challenge.icon;
            const offset = mod(slot - tick + SLOTS / 2, SLOTS) - SLOTS / 2;
            const isActive = offset === 0;
            const isNear = Math.abs(offset) <= 1;
            const scale = isActive ? 1 : isNear ? 0.5 : 0.35;

            return (
              <div
                key={slot}
                className="absolute inset-0"
                style={{ transform: `rotate(${slot * STEP}deg)` }}
              >
                {/* Zero-size anchor on the ring; the card and circle scale around it and tilt with the ring. */}
                <button
                  type="button"
                  onClick={() => goToSlot(slot)}
                  disabled={!isNear}
                  tabIndex={isNear ? 0 : -1}
                  aria-hidden={!isNear}
                  aria-label={challenge.title}
                  aria-current={isActive ? "true" : undefined}
                  className={`absolute left-1/2 top-0 block size-0 ${
                    isNear ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                  } ${isActive ? "z-10" : ""}`}
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: "0 0",
                    transition: `${move("transform")}, opacity 700ms`,
                  }}
                >
                  <span
                    className="absolute block overflow-hidden rounded-[2rem] bg-navy-900"
                    style={{
                      width: "var(--card-w)",
                      height: "var(--card-h)",
                      left: "calc(var(--card-w) / -2)",
                      bottom: "2.25rem",
                      filter: isActive ? "none" : "blur(5px) brightness(0.5) saturate(0.6)",
                      transition: reduceMotion ? "none" : `filter ${EASE}`,
                    }}
                  >
                    <Image
                      src={asset(challenge.image)}
                      alt=""
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/10"
                    />
                  </span>
                  <span
                    className={`absolute flex size-12 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ${
                      isActive ? "text-white ring-white" : "text-ink ring-ink/15"
                    }`}
                    style={{
                      left: "-1.5rem",
                      top: "-1.5rem",
                      transition: reduceMotion ? "none" : `color ${EASE}, box-shadow ${EASE}`,
                    }}
                  >
                    <span
                      aria-hidden
                      className="bg-brand-gradient absolute inset-0"
                      style={{
                        opacity: isActive ? 1 : 0,
                        transition: reduceMotion ? "none" : `opacity ${EASE}`,
                      }}
                    />
                    <Icon className="relative size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Heading and description of the active challenge, below its circle */}
      <div
        className="relative z-0 mx-auto grid w-full max-w-[15rem] pb-8 sm:max-w-sm"
        style={{ paddingTop: "calc(var(--apex) + 2.75rem)" }}
        aria-live="polite"
      >
        {challenges.map((challenge, index) => (
          <div
            key={challenge.title}
            aria-hidden={index !== active}
            className={`col-start-1 row-start-1 text-center transition-opacity duration-700 ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          >
            <h3 className="text-xl font-semibold uppercase leading-tight tracking-tight sm:text-2xl">
              {challenge.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{challenge.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
