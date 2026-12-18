import ProjectDetail from "@/components/projects/ProjectDetail";
import { getProject } from "@/data/projects";
import { pageMeta } from "@/data/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("amaya-hills-kandy");

export default function Page() {
  return <ProjectDetail project={getProject("amaya-hills-kandy")} description={pageMeta["amaya-hills-kandy"].description} />;
}
