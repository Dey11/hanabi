import { Instrument_Serif } from "next/font/google";
import Link from "next/link";

import { Reveal } from "@/components/reveal";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Wet paint dabs layered over the cream base: colour, position, size.
const DABS = [
  ["#FF7A1A", "-8%", "-40%", "46%"],
  ["#FF6FB5", "30%", "20%", "38%"],
  ["#FFD23F", "56%", "-50%", "36%"],
  ["#5BC0EB", "80%", "10%", "30%"],
] as const;

/** A full-width hand-painted stroke that hands the services section off to /illustrations. */
export default function IllustrationsPill() {
  return (
    // Wider than its centred parent, so the stroke runs off both screen edges.
    <Reveal className="mt-10 w-screen">
      <Link
        href="/illustrations"
        className="group relative flex w-full items-center justify-center gap-3 px-7 py-4 text-[#2B1608] transition-transform duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-black/40 active:scale-[0.99] sm:gap-4 sm:px-8"
      >
        {/* Displaces the pill's edge so it reads as a brush stroke, not a box. */}
        <svg className="absolute size-0" aria-hidden="true">
          <filter id="paint-edge">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.03 0.09"
              numOctaves="3"
              seed="7"
            />
            <feDisplacementMap in="SourceGraphic" scale="12" />
          </filter>
        </svg>
        <span
          aria-hidden="true"
          className="absolute -inset-x-8 inset-y-0 overflow-hidden bg-[#FFE8C7] [filter:url(#paint-edge)]"
        >
          {DABS.map(([color, left, top, size]) => (
            <span
              key={color}
              className="absolute aspect-square rounded-full opacity-80 blur-xl transition-transform duration-700 ease-out group-hover:translate-x-3"
              style={{ background: color, left, top, width: size }}
            />
          ))}
        </span>

        {/* One serif throughout; only the italic carries the emphasis. */}
        <span
          className={`${serif.className} relative text-center text-[1.75rem] leading-none tracking-[-0.01em] text-balance sm:text-[2rem]`}
        >
          We draw, too.{" "}
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1.5px] bg-position-[0_100%] bg-no-repeat pb-0.5 italic transition-[background-size] duration-500 ease-out group-hover:bg-size-[100%_1.5px] group-focus-visible:bg-size-[100%_1.5px]">
            See our illustrations
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative size-6 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
          aria-hidden="true"
        >
          <path d="M4 12h16m-6-6 6 6-6 6" />
        </svg>
      </Link>
    </Reveal>
  );
}
