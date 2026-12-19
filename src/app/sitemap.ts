import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { keeperTopics, keeperPath } from "@/lib/keepers-pages";
import { GAMES } from "@/lib/mock-games";
import { DOWNLOAD_PATH as EGORACTIVE_DOWNLOAD_PATH } from "@/config/egoractive.mjs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/games",
    "/about",
    "/contact",
    "/games/egoractive/account-deletion",
    EGORACTIVE_DOWNLOAD_PATH,
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const gameRoutes = GAMES.map((game) => ({
    url: `${SITE_URL}/games/${game.slug}`,
    lastModified: new Date(),
  }));

  const keeperRoutes = keeperTopics.flatMap(topic =>
    (["en", "tr"] as const).map(lang => ({ url: SITE_URL + keeperPath(topic, lang) }))
  );
  return [...staticRoutes, ...gameRoutes, ...keeperRoutes];
}
