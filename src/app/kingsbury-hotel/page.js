import ProjectDetail from "@/components/projects/ProjectDetail";
import { getProject } from "@/data/projects";
import { pageMeta } from "@/data/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("kingsbury-hotel");

export default function Page() {
  return <ProjectDetail project={getProject("kingsbury-hotel")} description={pageMeta["kingsbury-hotel"].description} />;
}
