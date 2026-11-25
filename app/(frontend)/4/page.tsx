import type { Metadata } from "next";

import HomeContent from "@/components/home-content";
import WorksCases from "@/components/works/works-cases";
import { workProjects } from "@/data/work-projects";

// Design exploration for the works section; kept out of search results.
export const metadata: Metadata = {
  title: "Works take 4",
  robots: { index: false, follow: false },
};

export default function WorksTake4() {
  return <HomeContent works={<WorksCases projects={workProjects} />} />;
}
