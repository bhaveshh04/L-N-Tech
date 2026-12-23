import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "L&N Tech",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0F1E26",
    theme_color: "#0F1E26",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
