"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";

import RevealImage from "@/components/reveal-image";
import { projectHref, type WorkProject } from "@/data/work-projects";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_CSS = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const ALL = "All";

// Project categories are fine-grained ("WEB APP | PRODUCT UI"); filters read
// better as a few broad disciplines.
const DISCIPLINES = [
  { label: "Websites", tags: ["WEBSITE", "LANDING"] },
  { label: "Product", tags: ["WEB APP", "PRODUCT UI"] },
  { label: "Mobile", tags: ["APP DESIGN"] },
  { label: "Branding", tags: ["BRANDING"] },
] as const;

const tagsOf = (project: WorkProject) =>
  project.category.split("|").map((part) => part.trim());

function matches(project: WorkProject, label: string) {
  if (label === ALL) return true;
  const discipline = DISCIPLINES.find((d) => d.label === label);
  const tags = tagsOf(project);
  return discipline?.tags.some((tag) => tags.includes(tag)) ?? false;
}

/** Discipline filters with counts, plus the projects the active one shows. */
export function useWorksFilter(projects: readonly WorkProject[]) {
  const [active, setActive] = useState<string>(ALL);

  const filters = [ALL, ...DISCIPLINES.map((d) => d.label)]
    .map((label) => ({
      label,
      count: projects.filter((project) => matches(project, label)).length,
    }))
    .filter((filter) => filter.count > 0);
  const visible = projects.filter((project) => matches(project, active));

  return { filters, active, setActive, visible };
}

export { pad, titleCase } from "@/data/work-projects";

/** Writes the pointer position to CSS variables so a badge can follow it without re-rendering. */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--cx",
    `${event.clientX - bounds.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--cy",
    `${event.clientY - bounds.top}px`,
  );
}

/** Stretched link to the case study; contributor tooltips sit above it. */
export function CaseStudyOverlay({ project }: { project: WorkProject }) {
  return (
    <Link
      href={projectHref(project)}
      aria-label={`Read the ${project.title} case study`}
      className="absolute inset-0 z-30 rounded-[inherit] focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:outline-none focus-visible:ring-inset"
    />
  );
}

/**
 * The project's screens, contained within the tile. Phone layouts sit in a row
 * and lift in sequence on hover; everything else wipes to its second screen.
 */
export function HoverSwapShot({
  project,
  padding = "p-5 sm:p-8",
  sizes = "(min-width: 768px) 60vw, 100vw",
}: {
  project: WorkProject;
  padding?: string;
  sizes?: string;
}) {
  const [first, second] = project.images;

  if (project.galleryLayout === "screens") {
    return (
      <div
        className={`absolute inset-0 grid grid-cols-3 gap-3 sm:gap-5 ${padding}`}
      >
        {project.images.map((image, idx) => (
          <div
            key={image.src}
            style={{ transitionDelay: `${idx * 60}ms` }}
            className={`relative transition-transform duration-700 ${EASE_CSS} group-hover:-translate-y-3`}
          >
            <RevealImage
              src={image.src}
              alt={image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 768px) 220px, 33vw"
              className="object-contain"
              wrapperClassName="absolute inset-0"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div
        className={`absolute inset-0 transition-transform duration-700 ${EASE_CSS} group-hover:scale-[0.97] ${padding}`}
      >
        <div className="relative h-full w-full">
          <RevealImage
            src={first.src}
            alt={first.alt}
            fill
            loading="lazy"
            sizes={sizes}
            className="object-contain"
            wrapperClassName="absolute inset-0"
          />
        </div>
      </div>
      {second ? (
        // The second screen wipes up from the bottom edge on hover.
        <div
          className={`absolute inset-0 bg-inherit transition-[clip-path] duration-700 [clip-path:inset(100%_0_0_0)] ${EASE_CSS} group-hover:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none ${padding}`}
        >
          <div className="relative h-full w-full">
            <RevealImage
              src={second.src}
              alt={second.alt}
              fill
              loading="lazy"
              sizes={sizes}
              className="object-contain"
              wrapperClassName="absolute inset-0"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
