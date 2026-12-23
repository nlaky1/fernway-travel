import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/sitemap.xml"],
        disallow: ["/admin/", "/api/"],
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: [
          "/",
          "/journeys",
          "/madhya-pradesh-women-tours",
          "/trips/",
          "/moments",
          "/stories",
          "/faq",
          "/match-trip",
          "/safety",
          "/about",
          "/register",
          "/contact",
          "/llms.txt",
        ],
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://www.fernway.in/sitemap.xml",
    host: "https://www.fernway.in",
  };
}
