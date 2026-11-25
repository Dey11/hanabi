import HomeContent from "@/components/home-content";
import WorkProjectsList from "@/components/work-projects-list";
import { workProjects } from "@/data/work-projects";

export default function Home() {
  return <HomeContent works={<WorkProjectsList projects={workProjects} />} />;
}
