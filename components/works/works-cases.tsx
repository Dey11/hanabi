"use client";

import Link from "next/link";
import { useState } from "react";

import ProjectContributorMasks from "@/components/project-contributor-masks";
import RevealImage from "@/components/reveal-image";
import { Reveal } from "@/components/reveal";
import {
  contributorNames,
  projectHref,
  type WorkProject,
  type WorkProjectImage,
} from "@/data/work-projects";
import { EASE_CSS, pad, titleCase } from "./works-shared";

const INITIAL_VISIBLE = 3;

const CONTRIBUTOR_NAMES = contributorNames;

/**
 * Take 4 — case files. After Blissful Studio's project highlights: each
 * project opens with a ledger of facts (scope, team, status) and a link to
 * its case study, then the work itself at full size in a quiet image grid.
 */
export default function WorksCases({
  projects,
}: {
  projects: readonly WorkProject[];
}) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <div className="mt-14 flex w-full max-w-6xl flex-col items-center">
      <div className="flex w-full flex-col gap-24 md:gap-32">
        {shown.map((project, idx) => (
          <Reveal key={project.title} delay={0}>
            <CaseFile project={project} number={idx + 1} />
          </Reveal>
        ))}
      </div>

      {!showAll && projects.length > INITIAL_VISIBLE ? (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="font-inter mt-20 inline-flex cursor-pointer items-center justify-center rounded-full bg-linear-to-b from-[#FDFDFD] to-[#F1F1F1]/0 p-px text-base font-medium text-[#303030] shadow-[0_2px_4px_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.16)] transition-transform duration-75 focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none active:scale-95"
        >
          <span className="rounded-full bg-[#E3E3E3]/80 px-5 py-1">
            See all {projects.length} projects
          </span>
        </button>
      ) : null}
    </div>
  );
}

function CaseFile({
  project,
  number,
}: {
  project: WorkProject;
  number: number;
}) {
  const href = projectHref(project);
  const team = project.contributors.map((c) => CONTRIBUTOR_NAMES[c]).join(", ");

  return (
    <article>
      <h3 className="flex items-baseline gap-3 text-3xl font-medium tracking-[-0.05em] text-[#1a1a1a] md:text-4xl">
        <span className="font-mono text-sm font-medium tracking-normal text-[#A0A0A0] tabular-nums">
          {pad(number)}
        </span>
        {titleCase(project.title)}
      </h3>

      {/* Ledger of facts, read left to right like a spec sheet. */}
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-black/10 pt-5 md:grid-cols-[1fr_1.4fr_1fr_auto] md:items-start">
        <Fact label="Scope">
          {project.category
            .split("|")
            .map((part) => part.trim())
            .join(", ")
            .toLowerCase()}
        </Fact>
        <Fact label="About">
          <span className="line-clamp-3">{project.description}</span>
        </Fact>
        <Fact label="Team">{team}</Fact>
        <div className="col-span-2 flex items-center gap-3 md:col-span-1 md:justify-end">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-[#6C6C6C] transition-colors hover:text-black"
            >
              Live site ↗
            </a>
          ) : null}
          <Link
            href={href}
            className="group/cta relative inline-flex overflow-hidden rounded-full border border-[#FF2500] px-4 py-1.5 text-sm font-medium text-white transition-transform duration-75 active:scale-95"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-b from-[#FF2500] from-30% to-[#FF9900] to-80%"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#FF9900] from-30% to-[#FF2500] to-120% opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100"
            />
            <span className="relative text-shadow-[#FF2500] text-shadow-xs">
              View case study
            </span>
          </Link>
        </div>
      </dl>

      <Link
        href={href}
        aria-label={`Read the ${project.title} case study`}
        className="group mt-8 block"
      >
        <CaseGallery project={project} />
      </Link>
    </article>
  );
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#A0A0A0] uppercase">
        {label}
      </dt>
      <dd className="mt-1.5 text-[15px] leading-snug text-[#1a1a1a]">
        {children}
      </dd>
    </div>
  );
}

/**
 * Two screens sit side by side; three become one tall lead and a stacked
 * pair; phone layouts share a single wide frame.
 */
function CaseGallery({ project }: { project: WorkProject }) {
  const [first, second, third] = project.images;

  if (project.galleryLayout === "screens") {
    return (
      <Frame className="h-[360px] sm:h-[520px]">
        <div className="absolute inset-0 grid grid-cols-3 gap-4 p-6 sm:gap-8 sm:p-10">
          {project.images.map((image, idx) => (
            <div
              key={image.src}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`relative transition-transform duration-700 ${EASE_CSS} group-hover:-translate-y-3`}
            >
              <Shot image={image} sizes="(min-width: 768px) 280px, 33vw" />
            </div>
          ))}
        </div>
        <ProjectContributorMasks contributors={project.contributors} />
      </Frame>
    );
  }

  if (second && third) {
    return (
      <div className="grid gap-4 md:h-[560px] md:grid-cols-12 md:grid-rows-2">
        <Frame className="h-[280px] md:col-span-7 md:row-span-2 md:h-auto">
          <Shot image={first} padded sizes="(min-width: 768px) 640px, 100vw" />
        </Frame>
        <Frame className="h-[220px] md:col-span-5 md:h-auto">
          <Shot image={second} padded sizes="(min-width: 768px) 460px, 100vw" />
        </Frame>
        <Frame className="h-[220px] md:col-span-5 md:h-auto">
          <Shot image={third} padded sizes="(min-width: 768px) 460px, 100vw" />
          <ProjectContributorMasks contributors={project.contributors} />
        </Frame>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[first, second]
        .filter((image): image is WorkProjectImage => Boolean(image))
        .map((image, idx, list) => (
          <Frame key={image.src} className="aspect-4/3">
            <Shot
              image={image}
              padded
              sizes="(min-width: 768px) 560px, 100vw"
            />
            {idx === list.length - 1 ? (
              <ProjectContributorMasks contributors={project.contributors} />
            ) : null}
          </Frame>
        ))}
    </div>
  );
}

function Frame({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/20 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-36px_rgba(0,0,0,0.4)] ${className}`}
    >
      {children}
    </div>
  );
}

function Shot({
  image,
  sizes,
  padded = false,
}: {
  image: WorkProjectImage;
  sizes: string;
  padded?: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 transition-transform duration-700 ${EASE_CSS} group-hover:scale-[1.02] ${padded ? "p-4 sm:p-7" : ""}`}
    >
      <div className="relative h-full w-full">
        <RevealImage
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes={sizes}
          className="object-contain"
          wrapperClassName="absolute inset-0"
        />
      </div>
    </div>
  );
}
