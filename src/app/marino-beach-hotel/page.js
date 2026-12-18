import ProjectDetail from "@/components/projects/ProjectDetail";
import { getProject } from "@/data/projects";
import { pageMeta } from "@/data/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("marino-beach-hotel");

export default function Page() {
  return <ProjectDetail project={getProject("marino-beach-hotel")} description={pageMeta["marino-beach-hotel"].description} />;
}
