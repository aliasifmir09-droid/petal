import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { careGuides } from "@/lib/care-guides";
import { blooms, colors, occasions, products, recipients, styles } from "@/lib/catalog";
import { localGuides } from "@/lib/hyperlocal-seo";
import { keywordTargets } from "@/lib/launch-plan";
import { laAreas, laNeighborhoodPath, laNeighborhoods } from "@/lib/los-angeles";
import { marketLandingPath, marketLandings } from "@/lib/market-landings";
import { neighborhoodPath, neighborhoods } from "@/lib/neighborhoods";
import { qaItems } from "@/lib/qa";
import { partnerShops } from "@/lib/sellers";
import { boroughs, site } from "@/lib/site";

/** Money / head-term URLs that should outrank thin content in the sitemap signal. */
const keywordPriorityUrls = new Set(
  keywordTargets.map((target) => target.primaryUrl),
);

const moneyPathPriority: Record<string, number> = {
  "": 1,
  "/mothers-day": 1,
  "/same-day-flower-delivery-nyc": 1,
  "/flower-delivery-nyc": 0.99,
  "/nyc/manhattan": 0.99,
  "/christmas": 0.98,
  "/flower-delivery-brooklyn-ny": 0.98,
  "/florist-queens-ny": 0.97,
  "/flower-bouquets": 0.98,
  "/rose-bouquet": 0.97,
  "/birthday-flower-bouquet": 0.96,
  "/luxury-bouquets-nyc": 0.96,
  "/hand-tied-flower-bouquet": 0.95,
  "/lily-free-bouquets-nyc": 0.94,
  "/flower-delivery-harlem-nyc": 0.95,
  "/arrangements": 0.96,
  "/same-day-flower-delivery-los-angeles": 0.7,
  "/order": 0.94,
  "/delivery": 0.94,
  "/nyc": 0.9,
  "/shop": 0.9,
  "/nyc-edge": 0.9,
  "/los-angeles": 0.72,
  "/categories": 0.88,
  "/facts": 0.85,
  "/ai": 0.85,
  "/faq": 0.9,
  "/press": 0.85,
  "/about": 0.85,
  /** Synonym / twin URLs — keep crawlable but demoted; canonical points at winners. */
  "/flower-bouquet": 0.35,
  "/bouquet-of-flowers": 0.35,
  "/same-day-flower-bouquet": 0.35,
  "/flower-bouquet-new-york-city": 0.35,
  "/luxury-flower-bouquet": 0.35,
  "/flower-delivery-manhattan-ny": 0.4,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const lastModified = new Date("2026-12-09T15:00:00.000Z");

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "daily" as const },
    { path: "/mothers-day", priority: 1, changeFrequency: "daily" as const },
    { path: "/categories", priority: 0.88, changeFrequency: "weekly" as const },
    { path: "/google-business", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/readiness", priority: 0.65, changeFrequency: "weekly" as const },
    { path: "/christmas", priority: 0.98, changeFrequency: "daily" as const },
    { path: "/launch", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/order", priority: 0.94, changeFrequency: "daily" as const },
    { path: "/arrangements", priority: 0.95, changeFrequency: "daily" as const },
    { path: "/shop", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/delivery", priority: 0.94, changeFrequency: "weekly" as const },
    { path: "/nyc", priority: 0.93, changeFrequency: "weekly" as const },
    { path: "/nyc-edge", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/los-angeles", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/facts", priority: 0.98, changeFrequency: "daily" as const },
    { path: "/ai", priority: 0.97, changeFrequency: "daily" as const },
    { path: "/policies", priority: 0.55, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/shipping", priority: 0.82, changeFrequency: "monthly" as const },
    { path: "/returns", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/care", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/delivery-zips", priority: 0.72, changeFrequency: "monthly" as const },
    { path: "/accessibility", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/cookies", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/sizes", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/updates", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.65, changeFrequency: "weekly" as const },
    { path: "/corporate", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/sell", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/sell/apply", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/sell/white-glove", priority: 0.82, changeFrequency: "weekly" as const },
    { path: "/sell/partner-badge", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/sell/shops", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/qa", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.82, changeFrequency: "daily" as const },
    { path: "/guides", priority: 0.88, changeFrequency: "weekly" as const },
    { path: "/local-seo", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/press", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/subscribe", priority: 0.55, changeFrequency: "monthly" as const },
  ].map((route) => ({
    url: `${base}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: moneyPathPriority[route.path] ?? route.priority,
  }));

  const productRoutes = products.map((product) => ({
    url: `${base}/shop/${product.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const occasionRoutes = occasions.map((occasion) => ({
    url: `${base}/occasions/${occasion.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const styleRoutes = styles.map((style) => ({
    url: `${base}/styles/${style.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const flowerRoutes = blooms.map((bloom) => ({
    url: `${base}/flowers/${bloom.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const colorRoutes = colors.map((color) => ({
    url: `${base}/colors/${color.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const recipientRoutes = recipients.map((recipient) => ({
    url: `${base}/for/${recipient.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.72,
  }));

  const boroughRoutes = boroughs.map((borough) => ({
    url: `${base}/nyc/${borough.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    /** Manhattan is the primary NYC money page. */
    priority: borough.slug === "manhattan" ? 0.98 : 0.85,
  }));

  const neighborhoodRoutes = neighborhoods
    .filter((n) => n.rankCore !== false)
    .map((n) => ({
      url: `${base}${neighborhoodPath(n)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: n.boroughSlug === "manhattan" ? 0.92 : 0.85,
    }));

  const laAreaRoutes = laAreas.map((area) => ({
    url: `${base}/los-angeles/${area.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.82,
  }));

  const laNeighborhoodRoutes = laNeighborhoods.map((n) => ({
    url: `${base}${laNeighborhoodPath(n)}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const marketRoutes = marketLandings.map((page) => {
    const path = marketLandingPath(page);
    const isKeyword = keywordPriorityUrls.has(path) && !page.canonicalPath;
    const override = moneyPathPriority[path];
    const isSynonym = Boolean(page.canonicalPath);
    return {
      url: `${base}${path}`,
      lastModified,
      changeFrequency: (isKeyword ? "daily" : "weekly") as "daily" | "weekly",
      priority:
        override ??
        (isSynonym
          ? 0.35
          : isKeyword
            ? 0.97
            : page.slug.includes("bouquet")
              ? 0.88
              : 0.8),
    };
  });

  const sellerRoutes = partnerShops.map((shop) => ({
    url: `${base}/sell/shops/${shop.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const qaRoutes = qaItems.map((item) => ({
    url: `${base}/qa/${item.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.72,
  }));

  const careRoutes = careGuides.map((guide) => ({
    url: `${base}/care/${guide.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const guideRoutes = localGuides.map((guide) => ({
    url: `${base}/guides/${guide.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...occasionRoutes,
    ...styleRoutes,
    ...flowerRoutes,
    ...colorRoutes,
    ...recipientRoutes,
    ...boroughRoutes,
    ...neighborhoodRoutes,
    ...laAreaRoutes,
    ...laNeighborhoodRoutes,
    ...marketRoutes,
    ...sellerRoutes,
    ...blogRoutes,
    ...guideRoutes,
    ...qaRoutes,
    ...careRoutes,
  ];
}
