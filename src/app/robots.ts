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
        userAgent: ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"],
        allow: ["/", "/madhya-pradesh-women-tours", "/trips/", "/moments", "/safety", "/about", "/register", "/contact"],
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://www.fernway.in/sitemap.xml",
    host: "https://www.fernway.in",
  };
}
