"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { marketingAssetUrl } from "@/lib/marketing-assets";

const BRAND_MARKS = [
  {
    src: marketingAssetUrl("Hanabi-branding/Desktop - 144.png"),
    alt: "Ballarat Box Sports",
  },
  {
    src: marketingAssetUrl("Hanabi-branding/Desktop - 113.png"),
    alt: "Nectar",
  },
  { src: marketingAssetUrl("Hanabi-branding/Hanabi 6.png"), alt: "Hibari" },
];

// Repeat the marks so the wheel always has enough tiles around its rim.
const TILES = [...BRAND_MARKS, ...BRAND_MARKS, ...BRAND_MARKS];
const COUNT = TILES.length;

// Tiles ride a wheel whose hub sits low in the card, so each one rises from
// the lower right like a sunrise, crests at the top and sets to the left.
const RADIUS = 270;
const SPACING_DEG = 360 / COUNT;
// Seconds for the wheel to advance one tile.
const STEP_SECONDS = 2.6;
// 0 = constant speed; higher eases each tile through the crest more slowly.
const CREST_EASE = 0.55;
// Angular half-width of the crest where a tile lifts and grows.
const CREST_DEG = 34;

/** Wheel rotation in tiles; continuous, but slowest as each tile crests. */
function wheelSteps(seconds: number) {
  const p = seconds / STEP_SECONDS;
  return p - (CREST_EASE / (2 * Math.PI)) * Math.sin(2 * Math.PI * p);
}

/** Transform for tile `i` once the wheel has turned `steps` tiles. */
function tileStyle(i: number, steps: number) {
  // Angle from the crest in degrees, wrapped into [-180, 180).
  const raw = (i - steps) * SPACING_DEG;
  const deg = ((((raw + 180) % 360) + 360) % 360) - 180;
  const rad = (deg * Math.PI) / 180;
  const crest =
    Math.abs(deg) < CREST_DEG
      ? (1 + Math.cos((Math.PI * deg) / CREST_DEG)) / 2
      : 0;

  const x = RADIUS * Math.sin(rad);
  const y = RADIUS * (1 - Math.cos(rad)) - 10 * crest;
  const scale = 1 + 0.12 * crest;

  return {
    transform: `translate(-50%, 0) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(deg * 0.6).toFixed(2)}deg) scale(${scale.toFixed(4)})`,
    // Tiles on the hidden underside of the wheel stay out of the way.
    visibility:
      Math.abs(deg) > 110 ? ("hidden" as const) : ("visible" as const),
    zIndex: String(Math.round((1 + Math.cos(rad)) * 10)),
  };
}

export function BrandingCard() {
  const wheelRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const inView = useInView(wheelRef, { margin: "100px" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let frame = 0;
    let last: number | null = null;

    const tick = (now: number) => {
      // Accumulate frame deltas so the wheel resumes where it paused offscreen.
      elapsedRef.current += last === null ? 0 : now - last;
      last = now;
      const steps = wheelSteps(elapsedRef.current / 1000);

      tileRefs.current.forEach((el, i) => {
        if (!el) return;
        const style = tileStyle(i, steps);
        el.style.transform = style.transform;
        el.style.visibility = style.visibility;
        el.style.zIndex = style.zIndex;
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, prefersReducedMotion]);

  return (
    <div
      style={{
        backgroundImage: `url('${marketingAssetUrl("gradients/mesh3.webp")}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="relative mx-auto flex h-[380px] w-full max-w-[calc(100vw-2rem)] flex-col rounded-2xl bg-white/70 inset-shadow-sm inset-shadow-black sm:h-[400px] sm:max-w-[400px]"
    >
      <div className="relative flex flex-1 flex-col">
        <div
          ref={wheelRef}
          // Tiles fade out below this horizon so they never cross the copy.
          className="absolute inset-0 overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_46%,transparent_64%)]"
        >
          {TILES.map((mark, i) => (
            <div
              key={i}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              // Server render and reduced motion both show the resting wheel.
              style={tileStyle(i, 0)}
              className="absolute top-[30px] left-1/2 size-[118px] overflow-hidden rounded-[3px] shadow-[0_24px_44px_-24px_rgba(0,0,0,0.7)] will-change-transform sm:top-[28px] sm:size-[128px]"
            >
              <Image
                src={mark.src}
                alt={i < BRAND_MARKS.length ? mark.alt : ""}
                aria-hidden={i < BRAND_MARKS.length ? undefined : true}
                width={1024}
                height={768}
                sizes="128px"
                quality={82}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="flex-1" />

        <div className="relative">
          <div className="relative z-20">
            <div className="px-5">
              <div className="relative z-10 flex items-center gap-2 pb-0.5">
                <div className="rounded-full bg-emerald-950/55 px-3 py-1 text-xs font-medium text-white shadow-sm inset-shadow-2xs inset-shadow-white/10 backdrop-blur-sm text-shadow-2xs sm:px-4 sm:text-sm">
                  Logo & Brand Identity
                </div>
                <div className="rounded-full bg-emerald-950/55 px-3 py-1 text-xs font-medium text-white shadow-sm inset-shadow-2xs inset-shadow-white/10 backdrop-blur-sm text-shadow-2xs sm:px-4 sm:text-sm">
                  Brand Strategy
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 p-5 pt-2 sm:pt-4">
              <h4 className="text-2xl font-medium text-black">Branding</h4>
              <p className="text-black/90">
                We design logos, brand identities and design systems, so your
                site and product look like one company.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
