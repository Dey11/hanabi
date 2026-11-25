import { marketingAssetUrl } from "@/lib/marketing-assets";

export type WorkProjectImage = {
  src: string;
  alt: string;
  mobileSrc?: string;
};

export type WorkProjectContributor =
  | "krish"
  | "roy"
  | "dey"
  | "sagarika"
  | "arsh";

export const contributorNames: Record<WorkProjectContributor, string> = {
  krish: "Krish",
  roy: "Roy",
  dey: "Dey",
  sagarika: "Sagarika",
  arsh: "Arsh",
};

/**
 * Layout follows image count (see `work-card-gallery.tsx`):
 * 1 — centered inset tile
 * 2 — side-by-side on desktop, stacked on mobile.
 * 3 — 2 side-by-side on top, 1 centered below.
 * 4 — 2×2 grid.
 */
export type WorkProjectImages =
  | readonly [WorkProjectImage]
  | readonly [WorkProjectImage, WorkProjectImage]
  | readonly [WorkProjectImage, WorkProjectImage, WorkProjectImage]
  | readonly [
      WorkProjectImage,
      WorkProjectImage,
      WorkProjectImage,
      WorkProjectImage,
    ];

/**
 * Long-form content for a project's case study page (`/work/[slug]`). Every
 * field is optional; the page falls back to the card description and images.
 */
export type WorkCaseStudy = {
  /** Lead paragraphs beside the gallery. */
  overview?: readonly string[];
  year?: string;
  /** Titled sections such as Challenge, Approach and Outcome. */
  sections?: readonly { heading: string; body: string }[];
  /** Extra images shown after the card images. */
  gallery?: readonly WorkProjectImage[];
};

export type WorkProject = {
  title: string;
  category: string;
  description: string;
  images: WorkProjectImages;
  galleryLayout?: "screens";
  contributors: readonly WorkProjectContributor[];
  liveUrl?: string;
  caseStudy?: WorkCaseStudy;
};

export const projectSlug = (project: WorkProject) =>
  project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const projectHref = (project: WorkProject) =>
  `/work/${projectSlug(project)}`;

/** "DOWN THE COVE" → "Down The Cove" for display headings. */
export const titleCase = (title: string) =>
  title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export const pad = (n: number) => String(n).padStart(2, "0");

export const workProjects: readonly WorkProject[] = [
  {
    title: "TRADE MOAI",
    category: "WEB APP | PRODUCT UI",
    description:
      "A trading web app concept: an interface built for scanning positions fast and deciding with confidence.",
    contributors: ["krish", "dey"],
    images: [
      {
        src: marketingAssetUrl("projects/tradeMoai1.png"),
        alt: "Trade Moai interface overview",
      },
      {
        src: marketingAssetUrl("projects/tradeMoai2.png"),
        alt: "Trade Moai trading dashboard",
      },
    ],
  },
  {
    title: "GO GYM",
    category: "APP DESIGN",
    description:
      "A fitness app design concept with fluid onboarding, a bold visual identity, and a dashboard that turns daily activity into habits.",
    contributors: ["krish"],
    galleryLayout: "screens",
    images: [
      {
        src: marketingAssetUrl("projects/go-gym-splash.webp"),
        alt: "Go Gym splash screen",
      },
      {
        src: marketingAssetUrl("projects/go-gym-activity.webp"),
        alt: "Go Gym physical activity selection",
      },
      {
        src: marketingAssetUrl("projects/go-gym-workouts.webp"),
        alt: "Go Gym workout library",
      },
    ],
  },
  {
    title: "DOWN THE COVE",
    category: "WEBSITE | LANDING",
    liveUrl: "https://dtc.cooldash.xyz",
    description:
      "An online store redesign and migration for a coastal, community-driven brand.",
    contributors: ["krish", "dey"],
    images: [
      {
        src: marketingAssetUrl("projects/dtc1.png"),
        alt: "Down The Cove hero screen",
      },
      {
        src: marketingAssetUrl("projects/dtc2.png"),
        alt: "Down The Cove feature section",
      },
      {
        src: marketingAssetUrl("projects/dtc3.png"),
        alt: "Down The Cove overview",
      },
    ],
  },
  {
    title: "BALLARAT BOX SPORTS",
    category: "WEBSITE | LANDING",
    liveUrl: "https://ballaratsports.vercel.app",
    description:
      "A bold, energetic website for Ballarat Box Sports, a community sports brand.",
    contributors: ["krish", "dey"],
    images: [
      {
        src: marketingAssetUrl("projects/ballaratboxsports1.png"),
        alt: "Ballarat Box Sports hero screen",
      },
      {
        src: marketingAssetUrl("projects/ballaratboxsports2.png"),
        alt: "Ballarat Box Sports feature section",
      },
      {
        src: marketingAssetUrl("projects/ballaratboxsports3.png"),
        alt: "Ballarat Box Sports overview",
      },
    ],
  },
  {
    title: "WABISABI",
    category: "WEBSITE | BRANDING",
    liveUrl: "https://wabisabi.pics",
    description:
      "A website and brand identity for Wabisabi, built around a calm, tactile look.",
    contributors: ["dey", "sagarika"],
    images: [
      {
        src: marketingAssetUrl("projects/wabisabi1.png"),
        alt: "Wabisabi hero screen",
      },
      {
        src: marketingAssetUrl("projects/wabisabi2.png"),
        alt: "Wabisabi feature section",
      },
    ],
  },
  {
    title: "COMP OPS",
    category: "WEB APP | PRODUCT UI",
    description:
      "A web app for competitive gaming: tournaments, leagues and communities, with clear tools for players and organizers.",
    contributors: ["krish"],
    images: [
      {
        src: marketingAssetUrl("projects/compops-dashboard.webp"),
        alt: "Comp Ops game dashboard with upcoming tournaments and competition navigation",
      },
      {
        src: marketingAssetUrl("projects/compops-organizations.webp"),
        alt: "Comp Ops organization workspace with teams, members, and activity",
      },
    ],
  },
  {
    title: "THOMAS BEWICK",
    category: "WEBSITE | BRANDING",
    liveUrl: "https://thomasbewick.co.uk",
    description:
      "An editorial website for the master engraver Thomas Bewick, pairing heritage craft with modern storytelling.",
    contributors: ["dey", "sagarika"],
    images: [
      {
        src: marketingAssetUrl("projects/thomasbewick1.png"),
        alt: "Thomas Bewick hero and gallery",
      },
      {
        src: marketingAssetUrl("projects/thomasbewick2.png"),
        alt: "Thomas Bewick engraving detail",
      },
    ],
  },
  {
    title: "LEADLY",
    category: "WEB APP | PRODUCT UI",
    liveUrl: "https://leadly.tryhanabi.com",
    description:
      "A lead management web app that helps teams track, follow up with and convert prospects.",
    contributors: ["arsh", "roy", "krish", "dey"],
    images: [
      {
        src: marketingAssetUrl("projects/leadly1.png"),
        alt: "Leadly dashboard overview",
      },
      {
        src: marketingAssetUrl("projects/leadly2.png"),
        alt: "Leadly lead details view",
      },
    ],
  },
];
