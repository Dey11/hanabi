import type { ReactNode } from "react";

import type {
  IllustrationArt,
  IllustrationPalette,
} from "@/data/illustrations";

type Scene = (palette: IllustrationPalette) => ReactNode;

/**
 * Stand-in artwork drawn in SVG so the illustration pages need no image files
 * yet. Each scene fills a 100×100 box and is cropped to its frame.
 */
const SCENES: Record<IllustrationArt, Scene> = {
  sun: ([, a, b, c]) => (
    <>
      <circle cx="50" cy="46" r="22" fill={c} />
      <path d="M0 66 C22 50 40 54 58 66 S88 76 100 60 V100 H0Z" fill={a} />
      <path d="M0 80 C24 68 46 74 64 82 S90 88 100 78 V100 H0Z" fill={b} />
    </>
  ),
  crane: ([, a, b, c, ink]) => (
    <>
      <circle cx="74" cy="24" r="9" fill={c} />
      <path d="M18 56 L50 40 L56 62Z" fill={a} />
      <path d="M50 40 L84 20 L56 62Z" fill={b} />
      <path d="M50 40 L34 14 L42 46Z" fill={ink} opacity="0.85" />
      <path d="M18 56 L6 50 L20 50Z" fill={ink} />
      <path d="M56 62 L70 84 L46 60Z" fill={a} opacity="0.7" />
    </>
  ),
  burst: ([, a, b, c]) => (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30} 50 46)`}>
          <path
            d="M50 36 V16"
            stroke={i % 2 ? a : b}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="50" cy="9" r="2" fill={c} />
        </g>
      ))}
      <circle cx="50" cy="46" r="5" fill={c} />
      <path
        d="M50 100 C48 84 52 72 50 58"
        stroke={a}
        strokeWidth="1.4"
        strokeDasharray="2 4"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  kite: ([, a, b, c, ink]) => (
    <>
      <ellipse cx="22" cy="24" rx="14" ry="6" fill="#fff" opacity="0.7" />
      <ellipse cx="80" cy="70" rx="16" ry="6" fill="#fff" opacity="0.7" />
      <path d="M56 14 L78 38 L56 70 L36 38Z" fill={a} />
      <path d="M56 14 L78 38 L56 38Z" fill={b} />
      <path d="M56 38 L56 70 L36 38Z" fill={c} />
      <path
        d="M56 70 C50 80 62 84 54 92 S44 98 40 100"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  blob: ([, a, b, c, ink]) => (
    <>
      <circle cx="22" cy="22" r="6" fill={c} />
      <path d="M22 100 C14 62 30 34 52 34 C76 34 90 62 80 100Z" fill={a} />
      <path d="M22 100 C20 84 26 76 36 76 S52 88 50 100Z" fill={b} />
      <circle cx="44" cy="56" r="3" fill={ink} />
      <circle cx="62" cy="56" r="3" fill={ink} />
      <path
        d="M47 66 C50 70 56 70 59 66"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  plant: ([, a, b, c, ink]) => (
    <>
      <path d="M50 70 V34" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M50 52 C30 52 24 38 26 28 C40 28 50 38 50 52Z" fill={a} />
      <path d="M50 44 C68 44 76 32 74 20 C60 20 50 30 50 44Z" fill={b} />
      <path d="M50 62 C64 62 70 54 70 46 C58 46 50 52 50 62Z" fill={a} />
      <path d="M34 70 H66 L62 92 H38Z" fill={c} />
      <path d="M0 92 H100 V100 H0Z" fill={ink} opacity="0.12" />
    </>
  ),
  moon: ([bg, a, b, c, ink]) => (
    <>
      {[
        [16, 18],
        [34, 34],
        [84, 14],
        [70, 44],
        [12, 50],
        [52, 12],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill={ink} />
      ))}
      <circle cx="66" cy="28" r="13" fill={c} />
      <circle cx="72" cy="24" r="12" fill={bg} />
      <path d="M0 100 L26 58 L44 80 L66 50 L100 100Z" fill={b} />
      <path d="M0 100 L20 76 L40 100Z M52 100 L78 70 L100 94 V100Z" fill={a} />
    </>
  ),
  wave: ([, a, b, c]) => (
    <>
      <circle cx="74" cy="26" r="11" fill={c} />
      {[b, a, b].map((fill, i) => (
        <path
          key={i}
          d="M-10 0 C5 -12 15 -12 30 0 S55 12 70 0 S95 -12 110 0 V70 H-10Z"
          transform={`translate(${i % 2 ? -18 : 0} ${52 + i * 16})`}
          fill={fill}
          opacity={1 - i * 0.12}
        />
      ))}
    </>
  ),
};

export default function MockIllustration({
  art,
  palette,
  className,
}: {
  art: IllustrationArt;
  palette: IllustrationPalette;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ background: palette[0] }}
      aria-hidden="true"
    >
      {SCENES[art](palette)}
    </svg>
  );
}
