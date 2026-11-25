import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/footer";
import Header from "@/components/header";
import RevealImage from "@/components/reveal-image";
import { Reveal } from "@/components/reveal";
import CaseStudyGallery from "@/components/works/case-study-gallery";
import {
  contributorNames,
  pad,
  projectHref,
  projectSlug,
  titleCase,
  workProjects,
} from "@/data/work-projects";

type CaseStudyParams = { params: Promise<{ slug: string }> };

const CONTRIBUTOR_NAMES = contributorNames;

export const dynamicParams = false;

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: projectSlug(project) }));
}

const findIndex = (slug: string) =>
  workProjects.findIndex((project) => projectSlug(project) === slug);

export async function generateMetadata({
  params,
}: CaseStudyParams): Promise<Metadata> {
  const project = workProjects[findIndex((await params).slug)];
  if (!project) return {};

  return {
    title: `${titleCase(project.title)} case study`,
    description: project.description,
    alternates: { canonical: projectHref(project) },
    // Indexable once each case study has its own long-form copy.
    robots: { index: false, follow: true },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyParams) {
  const index = findIndex((await params).slug);
  if (index === -1) notFound();

  const total = workProjects.length;
  const project = workProjects[index];
  const previous = workProjects[(index - 1 + total) % total];
  const next = workProjects[(index + 1) % total];
  const study = project.caseStudy;
  const overview = study?.overview ?? [project.description];
  const images = [...project.images, ...(study?.gallery ?? [])];

  return (
    <div className="font-inter min-h-screen bg-[#F6F6F6] text-[#1a1a1a]">
      <Header />

      <main className="mx-auto grid max-w-7xl gap-10 px-5 pt-28 pb-24 md:pt-32 lg:grid-cols-[20rem_1fr] lg:gap-14">
        {/* Facts stay in view while the gallery scrolls. */}
        <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
          <Reveal>
            <nav
              aria-label="Case studies"
              className="flex items-center justify-between font-mono text-xs font-medium tracking-[0.06em] text-[#6C6C6C] uppercase"
            >
              <Link
                href="/#works"
                className="transition-colors hover:text-black"
              >
                ← All work
              </Link>
              <span className="flex items-center gap-1">
                <Link
                  href={projectHref(previous)}
                  aria-label={`Previous: ${titleCase(previous.title)}`}
                  className="grid size-7 place-items-center rounded-full bg-white text-sm text-black shadow-[0_0_0_1px_rgba(0,0,0,0.08)] transition-transform active:scale-95"
                >
                  ←
                </Link>
                <span className="px-1.5 text-black tabular-nums">
                  {pad(index + 1)}
                  <span className="text-[#B0B0B0]"> / {pad(total)}</span>
                </span>
                <Link
                  href={projectHref(next)}
                  aria-label={`Next: ${titleCase(next.title)}`}
                  className="grid size-7 place-items-center rounded-full bg-white text-sm text-black shadow-[0_0_0_1px_rgba(0,0,0,0.08)] transition-transform active:scale-95"
                >
                  →
                </Link>
              </span>
            </nav>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-10 text-4xl leading-[0.95] font-medium tracking-[-0.05em] md:text-5xl">
              {titleCase(project.title)}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-black/10 pt-5">
              <Fact label="Scope">
                {project.category
                  .split("|")
                  .map((part) => part.trim())
                  .join(", ")
                  .toLowerCase()}
              </Fact>
              <Fact label="Team">
                {project.contributors
                  .map((c) => CONTRIBUTOR_NAMES[c])
                  .join(", ")}
              </Fact>
              {study?.year ? <Fact label="Year">{study.year}</Fact> : null}
              <Fact label="Status">{project.liveUrl ? "Live" : "Concept"}</Fact>
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-4 text-[17px] leading-relaxed text-[#3A3A3A]">
              {overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {study?.sections?.map((section) => (
              <section key={section.heading} className="mt-8">
                <h2 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#A0A0A0] uppercase">
                  {section.heading}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3A3A3A]">
                  {section.body}
                </p>
              </section>
            ))}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative mt-8 inline-flex overflow-hidden rounded-full border border-[#FF2500] px-4 py-1.5 text-sm font-medium text-white transition-transform duration-75 active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-[#FF2500] from-30% to-[#FF9900] to-80%"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-[#FF9900] from-30% to-[#FF2500] to-120% opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative text-shadow-[#FF2500] text-shadow-xs">
                  Visit live site ↗
                </span>
              </a>
            ) : null}
          </Reveal>
        </aside>

        <CaseStudyGallery
          images={images}
          screens={project.galleryLayout === "screens"}
        />
      </main>

      {/* Next project: a large, quiet hand-off to keep people reading. */}
      <Link
        href={projectHref(next)}
        className="group mx-auto mb-24 block max-w-7xl px-5"
      >
        <div className="grid items-center gap-6 border-t border-black/10 pt-8 md:grid-cols-[1fr_22rem]">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#A0A0A0] uppercase">
              Next case study
            </p>
            <p className="mt-3 text-4xl leading-none font-medium tracking-[-0.05em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-6xl">
              {titleCase(next.title)} <span className="text-[#FF5A00]">→</span>
            </p>
          </div>
          <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-white shadow-sm inset-shadow-sm inset-shadow-black/20">
            <div className="absolute inset-0 p-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
              <div className="relative h-full w-full">
                <RevealImage
                  src={next.images[0].src}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="352px"
                  className="object-contain"
                  wrapperClassName="absolute inset-0"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>

      <Footer />
    </div>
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
      <dd className="mt-1.5 text-[15px] leading-snug">{children}</dd>
    </div>
  );
}
