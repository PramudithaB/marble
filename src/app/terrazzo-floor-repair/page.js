import ServiceDetail from "@/components/sections/ServiceDetail";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("terrazzo-floor-repair");

export default function Page() {
  return <ServiceDetail service={getService("terrazzo-floor-repair")} />;
}
