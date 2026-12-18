import ServiceDetail from "@/components/sections/ServiceDetail";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("marble-granite-service");

export default function Page() {
  return <ServiceDetail service={getService("marble-granite-service")} />;
}
