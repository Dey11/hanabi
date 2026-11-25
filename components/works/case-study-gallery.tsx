"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import RevealImage from "@/components/reveal-image";
import { Reveal } from "@/components/reveal";
import type { WorkProjectImage } from "@/data/work-projects";

type Columns = 1 | 2;

/**
 * The case study's image column. A floating switch flips between one large
 * column for reading the details and two for taking in the whole project.
 */
export default function CaseStudyGallery({
  images,
  screens = false,
}: {
  images: readonly WorkProjectImage[];
  screens?: boolean;
}) {
  const [columns, setColumns] = useState<Columns>(screens ? 2 : 1);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative min-w-0">
      <LayoutGroup>
        <div
          className={`grid gap-4 ${columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"}`}
        >
          {images.map((image, idx) => (
            <motion.figure
              key={image.src}
              layout={!prefersReducedMotion}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
              className={`relative overflow-hidden rounded-xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/20 ${
                screens ? "aspect-4/5" : "aspect-16/10"
              }`}
            >
              <Reveal delay={idx === 0 ? 0.1 : 0} className="absolute inset-0">
                <div
                  className={`absolute inset-0 ${screens ? "p-8 sm:p-12" : "p-4 sm:p-8"}`}
                >
                  <div className="relative h-full w-full">
                    <RevealImage
                      src={image.src}
                      alt={image.alt}
                      fill
                      priority={idx === 0}
                      loading={idx === 0 ? undefined : "lazy"}
                      sizes={
                        columns === 2
                          ? "(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
                          : "(min-width: 1024px) 880px, 100vw"
                      }
                      className="object-contain"
                      wrapperClassName="absolute inset-0"
                    />
                  </div>
                </div>
              </Reveal>
            </motion.figure>
          ))}
        </div>

        {images.length > 1 ? (
          <div className="pointer-events-none sticky bottom-6 z-20 mt-6 hidden justify-center sm:flex">
            <div
              role="radiogroup"
              aria-label="Gallery layout"
              className="pointer-events-auto flex gap-1 rounded-full bg-white/80 p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-md"
            >
              {([1, 2] as const).map((option) => {
                const isActive = columns === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setColumns(option)}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none ${
                      isActive
                        ? "text-white"
                        : "text-[#6C6C6C] hover:text-black"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="case-study-columns"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#111]"
                      />
                    ) : null}
                    <ColumnsIcon count={option} />
                    <span className="relative">
                      {option === 1 ? "1 col" : "2 col"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </LayoutGroup>
    </div>
  );
}

function ColumnsIcon({ count }: { count: Columns }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 14 14"
      className="relative size-3.5"
      fill="currentColor"
    >
      {count === 1 ? (
        <rect x="2" y="2" width="10" height="10" rx="1.5" />
      ) : (
        <>
          <rect x="1.5" y="2" width="4.75" height="10" rx="1.25" />
          <rect x="7.75" y="2" width="4.75" height="10" rx="1.25" />
        </>
      )}
    </svg>
  );
}
