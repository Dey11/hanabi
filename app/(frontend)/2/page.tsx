import type { Metadata } from "next";

import HomeContent from "@/components/home-content";
import WorksBento from "@/components/works/works-bento";
import { workProjects } from "@/data/work-projects";

// Design exploration for the works section; kept out of search results.
export const metadata: Metadata = {
  title: "Works take 2",
  robots: { index: false, follow: false },
};

export default function WorksTake2() {
  return <HomeContent works={<WorksBento projects={workProjects} />} />;
}
