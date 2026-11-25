"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";

import ProjectContributorMasks from "@/components/project-contributor-masks";
import { Reveal } from "@/components/reveal";
import type { WorkProject } from "@/data/work-projects";
import {
  EASE,
  EASE_CSS,
  HoverSwapShot,
  CaseStudyOverlay,
  pad,
  trackPointer,
  useWorksFilter,
} from "./works-shared";

/** Rows alternate wide/narrow; a lone last tile takes the full row. */
function spanFor(idx: number, total: number) {
  if (idx === total - 1 && total % 2 === 1) return "md:col-span-12";
  const row = Math.floor(idx / 2);
  const wideFirst = row % 2 === 0;
  return (idx % 2 === 0) === wideFirst ? "md:col-span-7" : "md:col-span-5";
}

/**
 * Take 1 — filterable showcase grid. An asymmetric two-up grid in the manner of
 * Instrument and Koto: big quiet tiles, captions underneath, a second screen
 * revealed on hover, and discipline filters that reflow the grid in place.
 */
export default function WorksGrid({
  projects,
}: {
  projects: readonly WorkProject[];
}) {
  const { filters, active, setActive, visible } = useWorksFilter(projects);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-10 flex w-full max-w-6xl flex-col items-center">
      <LayoutGroup>
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#ECECEC] p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filters.map(({ label, count }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(label)}
                className={`relative shrink-0 cursor-pointer rounded-full py-1.5 pr-3.5 pl-4 text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none ${
                  isActive ? "text-black" : "text-[#7A7A7A] hover:text-black"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="works-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.06)]"
                  />
                ) : null}
                <span className="relative">
                  {label}
                  <sup className="ml-0.5 font-mono text-[10px] text-[#A0A0A0] tabular-nums">
                    {count}
                  </sup>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul
          layout={!prefersReducedMotion}
          className="mt-10 grid w-full grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, idx) => (
              <motion.li
                key={project.title}
                layout={!prefersReducedMotion}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: EASE,
                }}
                className={spanFor(idx, visible.length)}
              >
                <Reveal delay={(idx % 2) * 0.08}>
                  <GridTile
                    project={project}
                    number={projects.indexOf(project) + 1}
                  />
                </Reveal>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </div>
  );
}

function GridTile({
  project,
  number,
}: {
  project: WorkProject;
  number: number;
}) {
  return (
    <div className="group">
      <div
        onPointerMove={trackPointer}
        className="relative h-[320px] overflow-hidden rounded-xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/20 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-36px_rgba(0,0,0,0.45)] sm:h-[440px] lg:h-[500px]"
      >
        <HoverSwapShot
          project={project}
          padding={
            project.galleryLayout === "screens" ? "p-5 sm:p-7" : "p-5 sm:p-9"
          }
        />
        <CaseStudyOverlay project={project} />

        {/* Cursor badge for fine pointers, positioned by trackPointer. */}
        <span
          aria-hidden="true"
          style={{ translate: "var(--cx, 50%) var(--cy, 50%)" }}
          className={`pointer-events-none absolute top-0 left-0 z-40 hidden pointer-fine:block`}
        >
          <span
            className={`-mt-5 -ml-5 flex scale-0 items-center gap-1.5 rounded-full bg-[#111]/90 py-2 pr-3.5 pl-3 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-sm transition-[scale,opacity] duration-300 ${EASE_CSS} group-hover:scale-100 group-hover:opacity-100`}
          >
            <span className="size-1.5 rounded-full bg-linear-to-b from-[#FF2500] to-[#FF9900]" />
            Case study
          </span>
        </span>

        <ProjectContributorMasks contributors={project.contributors} />
      </div>

      <div className="mt-4 grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3">
        <span className="font-mono text-xs font-medium text-[#A0A0A0] tabular-nums">
          {pad(number)}
        </span>
        <h3 className="font-mono text-sm font-medium tracking-[0.06em] text-black uppercase">
          {project.title}
          {project.liveUrl ? (
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block text-[#FF5A00] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          ) : null}
        </h3>
        <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#9A9A9A] uppercase">
          {project.category}
        </span>
        <p className="col-start-2 col-end-4 mt-1.5 max-w-md text-[15px] leading-snug text-[#6C6C6C]">
          {project.description}
        </p>
      </div>
    </div>
  );
}
