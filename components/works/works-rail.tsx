"use client";

import { useRef, useState } from "react";

import ProjectContributorMasks from "@/components/project-contributor-masks";
import type { WorkProject } from "@/data/work-projects";
import {
  HoverSwapShot,
  CaseStudyOverlay,
  pad,
  titleCase,
  useWorksFilter,
} from "./works-shared";

// Lines the rail's first tile up with the 72rem content column.
const RAIL_INSET = "max(1.25rem, calc((100vw - 72rem) / 2))";

/**
 * Take 3 — horizontal rail. After Rejouice and Obys: large tiles on a
 * full-bleed, snap-scrolling track that breaks out of the column, with a
 * counter, progress line and arrow controls beside the filters.
 */
export default function WorksRail({
  projects,
}: {
  projects: readonly WorkProject[];
}) {
  const { filters, active, setActive, visible } = useWorksFilter(projects);
  const railRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);

  const syncProgress = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 0;
    setProgress(ratio);
    setCurrent(Math.round(ratio * (visible.length - 1)));
  };

  const step = (direction: 1 | -1) => {
    const rail = railRef.current;
    const tile = rail?.querySelector("li");
    if (!rail || !tile) return;
    rail.scrollBy({
      left: direction * (tile.clientWidth + 24),
      behavior: "smooth",
    });
  };

  const selectFilter = (label: string) => {
    setActive(label);
    railRef.current?.scrollTo({ left: 0 });
    setProgress(0);
    setCurrent(0);
  };

  return (
    <div className="mt-10 w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-2"
        >
          {filters.map(({ label, count }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectFilter(label)}
                className={`cursor-pointer rounded-full border px-3.5 py-1 text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none ${
                  isActive
                    ? "border-black bg-black text-white"
                    : "border-black/12 text-[#6C6C6C] hover:border-black/30 hover:text-black"
                }`}
              >
                {label}{" "}
                <span className="font-mono text-xs opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-medium text-black tabular-nums">
            {pad(current + 1)}
            <span className="text-[#B0B0B0]"> / {pad(visible.length)}</span>
          </span>
          <div className="flex gap-2">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => step(direction)}
                aria-label={
                  direction === 1 ? "Next project" : "Previous project"
                }
                className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-lg shadow-[0_1px_2px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.08)] transition-transform duration-75 hover:bg-[#FAFAFA] focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none active:scale-95"
              >
                {direction === 1 ? "→" : "←"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Breaks out of the section's 1.25rem gutter to run edge to edge. */}
      <ul
        ref={railRef}
        onScroll={syncProgress}
        style={{ paddingInline: RAIL_INSET, scrollPaddingInline: RAIL_INSET }}
        className="-mx-5 mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {visible.map((project) => (
          <li
            key={project.title}
            className="w-[85vw] shrink-0 snap-start sm:w-[34rem] lg:w-[40rem]"
          >
            <RailTile
              project={project}
              number={projects.indexOf(project) + 1}
            />
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 h-px max-w-6xl bg-black/10">
        <div
          className="h-px origin-left bg-linear-to-r from-[#FF2500] to-[#FF9900] transition-transform duration-150"
          style={{
            transform: `scaleX(${Math.max(progress, 1 / Math.max(visible.length, 1))})`,
          }}
        />
      </div>
    </div>
  );
}

function RailTile({
  project,
  number,
}: {
  project: WorkProject;
  number: number;
}) {
  return (
    <article className="group">
      <div className="relative h-[300px] overflow-hidden rounded-xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/20 sm:h-[400px] lg:h-[440px]">
        <HoverSwapShot
          project={project}
          sizes="(min-width: 1024px) 640px, 85vw"
        />
        <CaseStudyOverlay project={project} />
        <ProjectContributorMasks contributors={project.contributors} />
      </div>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium text-[#A0A0A0] tabular-nums">
          {pad(number)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-2xl leading-tight font-medium tracking-[-0.04em] text-black">
              {titleCase(project.title)}
              {project.liveUrl ? (
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-base text-[#FF5A00]"
                >
                  ↗
                </span>
              ) : null}
            </h3>
            <span className="shrink-0 font-mono text-xs font-medium tracking-[0.06em] text-[#9A9A9A] uppercase">
              {project.category}
            </span>
          </div>
          <p className="mt-1 max-w-md text-[15px] leading-snug text-[#6C6C6C]">
            {project.description}
          </p>
        </div>
      </div>
    </article>
  );
}
