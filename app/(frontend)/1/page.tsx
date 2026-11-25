import type { Metadata } from "next";

import HomeContent from "@/components/home-content";
import WorksGrid from "@/components/works/works-grid";
import { workProjects } from "@/data/work-projects";

// Design exploration for the works section; kept out of search results.
export const metadata: Metadata = {
  title: "Works take 1",
  robots: { index: false, follow: false },
};

export default function WorksTake1() {
  return <HomeContent works={<WorksGrid projects={workProjects} />} />;
}
