import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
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

  return [...staticRoutes, ...gameRoutes];
}
