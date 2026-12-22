import { blogPosts } from "@/app/data/blog";
import { getAllCheatGames } from "@/lib/blog-cheats";
import { issues } from "@/app/data/issues";
import { services } from "@/app/data/services";
import { SHOP_CONSOLES, SHOP_ENABLED, getProducts } from "@/lib/shop";
import { consoleIds } from "@/lib/console-catalog";
import { GAME_INSTALL_PACKAGE_TIERS } from "@/lib/game-install-packages";
import { tehranSitemapPaths } from "@/lib/locations/tehran";
import { repairSitemapPaths } from "./repair-seo";
import { clusterSitemapPaths } from "./topic-clusters";

export const GAME_INSTALL_CONSOLES = [
  "ps4",
  "ps5",
  "xbox-one",
  "xbox-series",
] as const;

export type SitemapEntry = {
  path: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
};

const createSitemapEntry = (
  path: string,
  changeFrequency: SitemapEntry["changeFrequency"],
  priority: number,
): SitemapEntry => ({
  path,
  changeFrequency,
  priority,
});

/** Public indexable routes for sitemap and internal linking. */
export const PUBLIC_SITEMAP_ENTRIES: SitemapEntry[] = [
  createSitemapEntry("/", "weekly", 1),
  createSitemapEntry("/diagnosis", "weekly", 0.9),
  createSitemapEntry("/services", "weekly", 0.9),
  createSitemapEntry("/issues", "weekly", 0.8),

  ...repairSitemapPaths().map((path) =>
    createSitemapEntry(
      path,
      "monthly",
      path === "/repair" ? 0.85 : 0.8,
    ),
  ),

  createSitemapEntry("/tracking", "monthly", 0.6),
  createSitemapEntry("/blog", "weekly", 0.75),

  ...blogPosts.map((post) =>
    createSitemapEntry(`/blog/${post.slug}`, "monthly", 0.7),
  ),

  ...getAllCheatGames().map((game) =>
    createSitemapEntry(
      `/blog/game-cheats-codes-2026/${game.gameSlug}`,
      "monthly",
      0.65,
    ),
  ),

  ...services.map((service) =>
    createSitemapEntry(`/services/${service.slug}`, "weekly", 0.85),
  ),

  ...clusterSitemapPaths().map((path) =>
    createSitemapEntry(path, "weekly", 0.8),
  ),

  ...tehranSitemapPaths().map((path) =>
    createSitemapEntry(
      path,
      "weekly",
      path === "/tehran" ? 0.88 : 0.84,
    ),
  ),

  ...issues.map((issue) =>
    createSitemapEntry(`/issues/${issue.slug}`, "monthly", 0.75),
  ),

  ...consoleIds.map((id) =>
    createSitemapEntry(`/consoles/${id}`, "weekly", 0.8),
  ),

  ...consoleIds.map((id) =>
    createSitemapEntry(`/consoles/${id}/issues`, "weekly", 0.72),
  ),

  createSitemapEntry("/about-us", "monthly", 0.45),
  createSitemapEntry("/contact", "monthly", 0.5),
  createSitemapEntry("/faq", "monthly", 0.55),
  createSitemapEntry("/terms", "yearly", 0.3),
  createSitemapEntry("/privacy-policy", "yearly", 0.3),

  createSitemapEntry("/services/game-install", "weekly", 0.7),
  createSitemapEntry("/gta-6-installation", "weekly", 0.86),
  createSitemapEntry("/gta-6-cheats", "weekly", 0.8),

  ...GAME_INSTALL_CONSOLES.map((slug) =>
    createSitemapEntry(
      `/services/game-install/${slug}`,
      "monthly",
      0.65,
    ),
  ),

  ...GAME_INSTALL_CONSOLES.map((slug) =>
    createSitemapEntry(
      `/services/game-install/${slug}/games`,
      "weekly",
      0.6,
    ),
  ),

  ...GAME_INSTALL_CONSOLES.flatMap((slug) =>
    GAME_INSTALL_PACKAGE_TIERS.map((tier) =>
      createSitemapEntry(
        `/services/game-install/${slug}/packages/${tier}`,
        "monthly",
        0.62,
      ),
    ),
  ),

  ...(SHOP_ENABLED
    ? [
        createSitemapEntry("/shop", "daily", 0.9),

        ...SHOP_CONSOLES.map((slug) =>
          createSitemapEntry(`/shop/${slug}`, "daily", 0.82),
        ),

        ...getProducts().map((product) =>
          createSitemapEntry(
            `/shop/${product.console}/${product.slug}`,
            "weekly",
            0.72,
          ),
        ),
      ]
    : []),
].filter(
  (entry) =>
    entry.path.startsWith("/") && !entry.path.includes("?"),
);