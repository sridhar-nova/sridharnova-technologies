
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://sridharnova.com/sitemap.xml",
    host: "https://sridharnova.com",
  };
}
