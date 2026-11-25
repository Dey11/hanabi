import type { Metadata } from "next";

import HomeContent from "@/components/home-content";
import WorksRail from "@/components/works/works-rail";
import { workProjects } from "@/data/work-projects";

// Design exploration for the works section; kept out of search results.
export const metadata: Metadata = {
  title: "Works take 3",
  robots: { index: false, follow: false },
};

export default function WorksTake3() {
  return <HomeContent works={<WorksRail projects={workProjects} />} />;
}
