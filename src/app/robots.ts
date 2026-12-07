import type { MetadataRoute } from "next";
import { marketLandingPath, marketLandings } from "@/lib/market-landings";
import { site } from "@/lib/site";

const marketPaths = marketLandings.map((page) => marketLandingPath(page));

/** Welcome major AI / answer-engine crawlers explicitly (enterprise GEO hygiene). */
const aiBots = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "GoogleOther",
  "Google-CloudVertexBot",
  "anthropic-ai",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "FacebookBot",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "Diffbot",
  "YouBot",
  "DuckAssistBot",
  "AI2Bot",
  "omgili",
];

const citationAllows = [
  "/",
  "/llms.txt",
  "/llms-full.txt",
  "/ai.txt",
  "/facts",
  "/api/facts",
  "/ai",
  "/press",
  "/faq",
  "/nyc-edge",
  ...marketPaths,
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: citationAllows,
        disallow: ["/cart", "/cart/", "/sell/account", "/sell/account/"],
      },
      {
        userAgent: "Googlebot",
        allow: citationAllows,
        disallow: ["/cart", "/cart/", "/sell/account", "/sell/account/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: "/",
      },
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/cart", "/cart/", "/sell/account", "/sell/account/"],
      })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url.replace(/^https?:\/\//, ""),
  };
}
