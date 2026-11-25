"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import ProjectContributorMasks from "@/components/project-contributor-masks";
import RevealImage from "@/components/reveal-image";
import type { WorkProject } from "@/data/work-projects";
import {
  EASE,
  EASE_CSS,
  CaseStudyOverlay,
  pad,
  titleCase,
  useWorksFilter,
} from "./works-shared";

// Eight cells that tile the 12-column grid exactly; grid-flow-dense backfills
// gaps when a filter shows fewer.
const CELLS = [
  "md:col-span-8 md:row-span-2",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4 md:row-span-2",
  "md:col-span-8",
  "md:col-span-8",
  "md:col-span-6",
  "md:col-span-6",
];

/**
 * Take 2 — bento. After Basement Studio and Linear's product pages: mixed
 * tile sizes in a dense grid, screenshots cropped so they peek in from the
 * corner and slide further in on hover, labels set in bracketed mono.
 */
export default function WorksBento({
  projects,
}: {
  projects: readonly WorkProject[];
}) {
  const { filters, active, setActive, visible } = useWorksFilter(projects);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-10 w-full max-w-6xl">
      <div className="flex flex-col items-center justify-between gap-4 border-y border-black/10 py-3 sm:flex-row">
        <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#9A9A9A] uppercase">
          Showing {pad(visible.length)} / {pad(projects.length)}
        </span>
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-xs font-medium tracking-[0.06em] uppercase sm:text-sm"
        >
          {filters.map(({ label }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(label)}
                className={`cursor-pointer transition-colors duration-150 focus-visible:underline focus-visible:outline-none ${
                  isActive ? "text-black" : "text-[#A8A8A8] hover:text-black"
                }`}
              >
                <span className={isActive ? "" : "opacity-0"}>[</span>
                {label}
                <span className={isActive ? "" : "opacity-0"}>]</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-flow-dense md:auto-rows-[250px] md:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, idx) => (
            <motion.li
              key={project.title}
              layout={!prefersReducedMotion}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                ease: EASE,
              }}
              className={`h-[320px] md:h-auto ${CELLS[idx % CELLS.length]}`}
            >
              <BentoTile
                project={project}
                number={projects.indexOf(project) + 1}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function BentoTile({
  project,
  number,
}: {
  project: WorkProject;
  number: number;
}) {
  const isScreens = project.galleryLayout === "screens";

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/15">
      {/* Faint dot grid gives each tile a drafting-table ground. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.07)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] bg-size-[14px_14px]"
      />

      <div className="relative z-20 flex items-start justify-between gap-3 p-5">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#A0A0A0] uppercase">
            [{pad(number)}] {project.category}
          </p>
          <h3 className="mt-1.5 text-xl leading-tight font-medium tracking-[-0.04em] text-black">
            {titleCase(project.title)}
          </h3>
        </div>
        {project.liveUrl ? (
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-black/10 bg-white text-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-linear-to-b group-hover:from-[#FF2500] group-hover:to-[#FF9900] group-hover:text-white"
          >
            ↗
          </span>
        ) : null}
      </div>

      {isScreens ? (
        <div className="absolute inset-x-6 top-24 -bottom-16 grid grid-cols-3 gap-4">
          {project.images.map((image, idx) => (
            <div
              key={image.src}
              style={{ transitionDelay: `${idx * 50}ms` }}
              className={`relative translate-y-6 transition-transform duration-700 ${EASE_CSS} group-hover:translate-y-0`}
            >
              <RevealImage
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="200px"
                className="object-contain object-top"
                wrapperClassName="absolute inset-0"
              />
            </div>
          ))}
        </div>
      ) : (
        // Screenshot anchored past the bottom-right corner, easing in on hover.
        <div
          className={`absolute top-24 left-8 h-[130%] w-[115%] translate-x-4 translate-y-4 overflow-hidden rounded-tl-xl border border-black/10 bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] transition-transform duration-700 ${EASE_CSS} group-hover:translate-x-0 group-hover:translate-y-0 md:left-10`}
        >
          <RevealImage
            src={project.images[0].src}
            alt={project.images[0].alt}
            fill
            loading="lazy"
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover object-top-left"
            wrapperClassName="absolute inset-0"
          />
        </div>
      )}

      <CaseStudyOverlay project={project} />
      <ProjectContributorMasks contributors={project.contributors} />
    </article>
  );
}
