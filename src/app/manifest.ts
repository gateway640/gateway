import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.legalName,
    short_name: SITE_CONFIG.brandName,
    description:
      "Website Development, Mobile App Development, Custom Software Engineering, E-Commerce & Technical SEO Agency.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0066CC",
    icons: [
      {
        src: "/images/brand/favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
