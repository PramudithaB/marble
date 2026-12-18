import { company } from "@/data/company";

export default function manifest() {
  return {
    name: company.schemaName,
    short_name: company.name,
    description: company.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#17191b",
    theme_color: "#17191b",
    icons: [{ src: "/images/logo/marble-doctor-icon.png", sizes: "512x512", type: "image/png" }],
  };
}
