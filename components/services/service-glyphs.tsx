"use client";

import {
  motion,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import type { ReactNode } from "react";

/**
 * Line icons for the services grid. Each has a resting and an active drawing
 * with identical path commands so Motion can morph between them, plus a
 * second beat (a fill, a spark, a tilt) that lands just after the morph.
 */
export type GlyphProps = { active: boolean };

const SPRING: Transition = { type: "spring", stiffness: 300, damping: 18 };
const LATE: Transition = { ...SPRING, delay: 0.08 };
const REST = { rotate: 0, y: 0, scale: 1 };
const TINT = { fill: "currentColor", stroke: "none" } as const;

function Glyph({
  active,
  pose,
  children,
}: GlyphProps & { pose: TargetAndTransition; children: ReactNode }) {
  return (
    <motion.span
      className="block"
      initial={false}
      animate={active ? pose : REST}
      transition={SPRING}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-10 overflow-visible"
        aria-hidden="true"
      >
        {children}
      </svg>
    </motion.span>
  );
}

/** A path that morphs from `from` to `to` while active. */
function Morph({
  active,
  from,
  to,
  tint = false,
}: GlyphProps & { from: string; to: string; tint?: boolean }) {
  return (
    <motion.path
      initial={false}
      animate={{
        d: active ? to : from,
        ...(tint ? { fillOpacity: active ? 0.16 : 0 } : null),
      }}
      transition={SPRING}
      fill={tint ? "currentColor" : undefined}
    />
  );
}

/** A four-point spark that pops in, the Hanabi firework. */
function Spark({
  active,
  x,
  y,
  size = 1,
  delay = 0.1,
}: GlyphProps & { x: number; y: number; size?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <motion.path
        d="M0-3C.3-1.1 1.1-.3 3 0 1.1.3.3 1.1 0 3-.3 1.1-1.1.3-3 0-1.1-.3-.3-1.1 0-3Z"
        {...TINT}
        initial={false}
        animate={{ scale: active ? 1 : 0, rotate: active ? 0 : -90 }}
        transition={{ ...SPRING, delay: active ? delay : 0 }}
      />
    </g>
  );
}

/** Code brackets settle into a page: a picture and two lines of text. */
export function WebsiteGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ y: -2 }}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 8.5H21" />
      <motion.rect
        x="6.5"
        y="11.2"
        width="4.6"
        height="5.6"
        rx="1"
        {...TINT}
        initial={false}
        animate={{ scale: active ? 1 : 0, opacity: active ? 0.9 : 0 }}
        transition={LATE}
      />
      <Morph
        active={active}
        from="M10 11.5 L8 14 L10 16.5"
        to="M13.5 12.2 L15.5 12.2 L17.5 12.2"
      />
      <Morph
        active={active}
        from="M14 11.5 L16 14 L14 16.5"
        to="M13.5 15.8 L14.8 15.8 L16 15.8"
      />
    </Glyph>
  );
}

/** An internal dashboard: a blank laptop screen fills with a chart and its trend line. */
export function WebAppGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ y: -2 }}>
      <path d="M5 15V6.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V15Z" />
      <Morph
        active={active}
        from="M2.5 18.5 L12 18.5 L21.5 18.5"
        to="M1.5 18.5 L12 18.5 L22.5 18.5"
      />
      <Morph
        active={active}
        from="M8.5 12.6 V12.2 M12 12.6 V12.2 M15.5 12.6 V12.2"
        to="M8.5 12.6 V10.6 M12 12.6 V9.4 M15.5 12.6 V7.8"
      />
      <motion.path
        d="M7.5 9.6 10.5 8 13 8.8 16.8 6"
        strokeWidth={1.1}
        initial={false}
        animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={LATE}
      />
    </Glyph>
  );
}

/** The phone tips over, a card slides up and a notification lands. */
export function MobileGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: -8, y: -1 }}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <motion.rect
        x="9.5"
        width="5"
        rx="1"
        fill="currentColor"
        initial={false}
        animate={
          active
            ? { y: 8, height: 6.5, fillOpacity: 0.16 }
            : { y: 18, height: 0.01, fillOpacity: 0 }
        }
        transition={SPRING}
      />
      <motion.circle
        cx="17"
        cy="4"
        r="2.3"
        {...TINT}
        initial={false}
        animate={{ scale: active ? 1 : 0 }}
        transition={{ ...SPRING, delay: active ? 0.16 : 0 }}
      />
    </Glyph>
  );
}

/** A plain dot bursts into a firework. */
export function BrandGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: 90, scale: 1.06 }}>
      <Morph
        active={active}
        tint
        from="M12 5 C15.9 5 19 8.1 19 12 C19 15.9 15.9 19 12 19 C8.1 19 5 15.9 5 12 C5 8.1 8.1 5 12 5 Z"
        to="M12 3.5 C12.8 8.5 15.5 11.2 20.5 12 C15.5 12.8 12.8 15.5 12 20.5 C11.2 15.5 8.5 12.8 3.5 12 C8.5 11.2 11.2 8.5 12 3.5 Z"
      />
      <Spark active={active} x={19.5} y={4.5} size={0.75} delay={0.12} />
      <Spark active={active} x={4.5} y={5} size={0.5} delay={0.18} />
      <Spark active={active} x={5} y={19.5} size={0.6} delay={0.24} />
    </Glyph>
  );
}

const HANDLES = [
  { rest: [7, 7], bent: [5.6, 5.6] },
  { rest: [17, 7], bent: [18.4, 5.6] },
  { rest: [17, 17], bent: [18.4, 18.4] },
  { rest: [7, 17], bent: [5.6, 18.4] },
] as const;

/** A square frame is pulled into a rounded mark by its vector handles. */
export function LogoGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: 45 }}>
      <Morph
        active={active}
        tint
        from="M7 7 C10.3 7 13.7 7 17 7 C17 10.3 17 13.7 17 17 C13.7 17 10.3 17 7 17 C7 13.7 7 10.3 7 7 Z"
        to="M5.6 5.6 C9.5 8.6 14.5 8.6 18.4 5.6 C15.4 9.5 15.4 14.5 18.4 18.4 C14.5 15.4 9.5 15.4 5.6 18.4 C8.6 14.5 8.6 9.5 5.6 5.6 Z"
      />
      {HANDLES.map(({ rest, bent }) => {
        const [x, y] = active ? bent : rest;
        return (
          <motion.rect
            key={rest.join()}
            width="2.8"
            height="2.8"
            rx="0.6"
            {...TINT}
            initial={false}
            animate={{ x: x - 1.4, y: y - 1.4 }}
            transition={SPRING}
          />
        );
      })}
    </Glyph>
  );
}

const SYSTEM_TILES = [
  { from: [4, 4, 7, 7], to: [4, 4, 16, 5] },
  { from: [13, 4, 7, 7], to: [12, 11, 8, 3.5] },
  { from: [4, 13, 7, 7], to: [4, 11, 6, 9] },
  { from: [13, 13, 7, 7], to: [12, 16.5, 8, 3.5] },
] as const;

/** Four equal tiles rearrange into a component layout. */
export function SystemGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ y: -1 }}>
      {SYSTEM_TILES.map(({ from, to }, idx) => {
        const [x, y, width, height] = active ? to : from;
        return (
          <motion.rect
            key={from.join()}
            rx="1.6"
            fill="currentColor"
            initial={false}
            animate={{
              x,
              y,
              width,
              height,
              fillOpacity: active && idx === 0 ? 0.16 : 0,
            }}
            transition={{ ...SPRING, delay: idx * 0.03 }}
          />
        );
      })}
    </Glyph>
  );
}

/** The bag hops, its handle lifts and the seam ticks into a checkmark. */
export function ShopGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ y: -3, rotate: -5 }}>
      <motion.path
        d="M5.5 9H18.5L19.4 18.8a1.6 1.6 0 0 1-1.6 1.7H6.2a1.6 1.6 0 0 1-1.6-1.7Z"
        fill="currentColor"
        initial={false}
        animate={{ fillOpacity: active ? 0.16 : 0 }}
        transition={LATE}
      />
      <Morph
        active={active}
        from="M9 9 C9 5.4 15 5.4 15 9"
        to="M9 9 C9 2.8 15 2.8 15 9"
      />
      <Morph
        active={active}
        from="M9.5 14.5 L12 14.5 L14.5 14.5"
        to="M9.2 14.6 L11.3 16.7 L15 12.8"
      />
    </Glyph>
  );
}

/** A straight hand-off reroutes itself into a workflow and fires. */
export function AutomationGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ scale: 1.05 }}>
      <motion.circle
        cx="5.5"
        r="2.2"
        fill="currentColor"
        initial={false}
        animate={{ cy: active ? 7.5 : 12, fillOpacity: active ? 0.16 : 0 }}
        transition={SPRING}
      />
      <Morph
        active={active}
        from="M7.7 12 C11 12 13 12 16.3 12"
        to="M7.7 7.5 C12.8 7.5 11.2 16.5 16.3 16.5"
      />
      <motion.rect
        x="16.3"
        width="4.4"
        height="4.4"
        rx="1.2"
        fill="currentColor"
        initial={false}
        animate={{ y: active ? 14.3 : 9.8, fillOpacity: active ? 0.16 : 0 }}
        transition={SPRING}
      />
      <Spark active={active} x={17.5} y={6} />
    </Glyph>
  );
}

/** The bot perks up: its eyes crease and its mouth turns into a smile. */
export function BotGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: -6, y: -2 }}>
      <motion.path
        d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.5v-3.5H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z"
        fill="currentColor"
        initial={false}
        animate={{ fillOpacity: active ? 0.16 : 0 }}
        transition={LATE}
      />
      <Morph
        active={active}
        from="M9.2 8.8 C9.2 9.3 9.2 9.7 9.2 10.2"
        to="M8.4 9.9 C8.9 8.9 9.7 8.9 10.2 9.9"
      />
      <Morph
        active={active}
        from="M14.8 8.8 C14.8 9.3 14.8 9.7 14.8 10.2"
        to="M13.8 9.9 C14.3 8.9 15.1 8.9 15.6 9.9"
      />
      <Morph
        active={active}
        from="M10 13 C11 13 13 13 14 13"
        to="M9.3 12.2 C10.6 14.6 13.4 14.6 14.7 12.2"
      />
    </Glyph>
  );
}

/** Crooked blocks straighten into a tidy interface with a fresh shine. */
export function RevampGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ y: -2 }}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <Morph active={active} from="M6.5 10 L12.5 8" to="M7 8.8 L14 8.8" />
      <Morph active={active} from="M9 13.4 L17.5 11.6" to="M7 12.3 L17 12.3" />
      <Morph active={active} from="M6 14.6 L11 16.6" to="M7 15.8 L12 15.8" />
      <Spark active={active} x={20.5} y={4.5} size={1.1} />
    </Glyph>
  );
}

/** The search lens tips up as the flat line inside it starts to climb. */
export function SeoGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: -8, y: -2 }}>
      <motion.circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        fill="currentColor"
        initial={false}
        animate={{ fillOpacity: active ? 0.16 : 0 }}
        transition={LATE}
      />
      <path d="M15.3 15.3 20 20" />
      <Morph
        active={active}
        from="M7.5 10.5 L9.5 10.5 L11.5 10.5 L13.5 10.5"
        to="M7.3 12.6 L9.6 10.4 L11.2 11.6 L13.7 8.4"
      />
      <Spark active={active} x={19} y={5} size={0.9} />
    </Glyph>
  );
}

/** A flat horizon rises into hills as the sun comes up. */
export function IllustrationGlyph({ active }: GlyphProps) {
  return (
    <Glyph active={active} pose={{ rotate: 4, y: -2 }}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <motion.circle
        cx="16"
        r="1.8"
        fill="currentColor"
        initial={false}
        animate={{ cy: active ? 8.6 : 14, fillOpacity: active ? 1 : 0 }}
        transition={LATE}
      />
      <Morph
        active={active}
        tint
        from="M3.5 16.5 L8.5 16.5 L12 16.5 L15 16.5 L20.5 16.5"
        to="M3.5 17.5 L8.5 11.5 L12 15 L15 12.8 L20.5 17.5"
      />
    </Glyph>
  );
}
