"use client";

import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

import type { Illustration } from "@/data/illustrations";
import MockIllustration from "./mock-illustration";

const COLUMNS = 5;
// Each axis repeats its content so the canvas can wrap around forever.
const X_COPIES = 2;
const Y_COPIES = 3;
// Columns move at slightly different rates and start at different heights.
const SPEEDS = [1, 0.84, 1.1, 0.92, 1.04];
const OFFSETS = [120, 300, 40, 220, 160];
const TILTS = [-1.5, 1, -1, 2, -2, 1.5];
// Idle drift in px/s; a thrown canvas loses 95% of its speed each second.
const DRIFT = { x: -14, y: -9 };
const FRICTION = 0.05;

/** Maps any offset onto (-period, 0] so repeated content lines up seamlessly. */
const wrap = (value: number, period: number) =>
  period ? ((value % period) - period) % period : 0;

/** Tracks the size of one repeat of an element that holds `copies` repeats. */
function usePeriod(
  ref: RefObject<HTMLDivElement | null>,
  axis: "offsetWidth" | "offsetHeight",
  copies: number,
) {
  const period = useRef(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      period.current = element[axis] / copies;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, axis, copies]);

  return period;
}

function Column({
  items,
  index,
  y,
}: {
  items: readonly Illustration[];
  index: number;
  y: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const period = usePeriod(ref, "offsetHeight", Y_COPIES);
  const columnY = useTransform(y, (value) =>
    wrap(value * SPEEDS[index], period.current),
  );

  return (
    <div
      className="shrink-0 pr-8 md:pr-14"
      style={{ marginTop: -OFFSETS[index] }}
    >
      <motion.div
        ref={ref}
        style={{ y: columnY }}
        className="flex w-56 flex-col md:w-[340px]"
      >
        {Array.from({ length: Y_COPIES }, (_, copy) =>
          items.map((item, idx) => (
            <div key={`${copy}-${item.title}`} className="pb-8 md:pb-14">
              <div
                style={{ rotate: `${TILTS[(idx + index) % TILTS.length]}deg` }}
                className={`overflow-hidden rounded-[26px] border-[5px] border-white shadow-[0_2px_4px_rgba(20,30,50,0.06),0_24px_48px_-28px_rgba(20,30,50,0.45)] ${item.aspect}`}
              >
                <MockIllustration
                  art={item.art}
                  palette={item.palette}
                  className="size-full"
                />
              </div>
            </div>
          )),
        )}
      </motion.div>
    </div>
  );
}

/**
 * An endless dotted canvas of illustration tiles. Drag to pan in any
 * direction; it keeps gliding after a throw and drifts slowly when left alone.
 */
export default function IllustrationCanvas({
  items,
}: {
  items: readonly Illustration[];
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const velocity = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const reduced = useReducedMotion();

  const planeRef = useRef<HTMLDivElement>(null);
  const periodX = usePeriod(planeRef, "offsetWidth", X_COPIES);
  const planeX = useTransform(x, (value) => wrap(value, periodX.current));
  const dots = useMotionTemplate`${x}px ${y}px`;

  useAnimationFrame((_, delta) => {
    if (dragging.current) return;
    const speed = velocity.current;
    const coasting = Math.abs(speed.x) > 1 || Math.abs(speed.y) > 1;
    if (reduced && !coasting) return;

    const seconds = Math.min(delta, 50) / 1000;
    const drift = reduced ? 0 : 1;
    x.set(x.get() + (speed.x + DRIFT.x * drift) * seconds);
    y.set(y.get() + (speed.y + DRIFT.y * drift) * seconds);
    const decay = FRICTION ** seconds;
    speed.x *= decay;
    speed.y *= decay;
  });

  return (
    <motion.div
      aria-hidden="true"
      onPanStart={() => {
        dragging.current = true;
      }}
      onPan={(_, info) => {
        x.set(x.get() + info.delta.x);
        y.set(y.get() + info.delta.y);
      }}
      onPanEnd={(_, info) => {
        dragging.current = false;
        velocity.current = { x: info.velocity.x, y: info.velocity.y };
      }}
      style={{ backgroundPosition: dots }}
      // Vertical swipes stay with the page on touch so pricing is reachable.
      className="absolute inset-0 cursor-grab touch-pan-y overflow-hidden bg-[#EEF0F2] bg-[radial-gradient(#D3D9DF_2px,transparent_2px)] bg-size-[40px_40px] select-none active:cursor-grabbing"
    >
      <motion.div ref={planeRef} style={{ x: planeX }} className="flex w-max">
        {Array.from({ length: COLUMNS * X_COPIES }, (_, slot) => {
          const column = slot % COLUMNS;
          return (
            <Column
              key={slot}
              index={column}
              y={y}
              items={items.filter((_, idx) => idx % COLUMNS === column)}
            />
          );
        })}
      </motion.div>
    </motion.div>
  );
}
