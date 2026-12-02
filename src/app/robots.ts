import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/audit", "/api/"],
      },
    ],
    sitemap: "https://www.paulskidmoreii.com/sitemap.xml",
  };
}
