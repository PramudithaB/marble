import ServiceDetail from "@/components/sections/ServiceDetail";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("wooden-flooring-and-furniture-services");

export default function Page() {
  return <ServiceDetail service={getService("wooden-flooring-and-furniture-services")} />;
}
