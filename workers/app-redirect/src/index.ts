// Egoractive QR yönlendirmesi — egoragames.com/games/egoractive/indir
//
// iPhone/iPad/iPod  → App Store (302)
// Android           → Google Play (302)
// Diğer her şey (masaüstü, bot, "Macintosh" görünen iPad) → isteği GitHub
// Pages'e geçirir, rozetli masaüstü sayfası döner. iPadOS'u o sayfadaki
// küçük script yakalar.
//
// Tüm sabitler src/config/egoractive.mjs içinde.
import {
  CAMPAIGN_PARAM,
  DOWNLOAD_PATH,
  buildStoreUrl,
  detectPlatform,
  sanitizeCampaign,
} from "../../../src/config/egoractive.mjs";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  Vary: "User-Agent",
};

function isDownloadPath(pathname: string): boolean {
  return pathname === DOWNLOAD_PATH || pathname === `${DOWNLOAD_PATH}/` || pathname === `${DOWNLOAD_PATH}.html`;
}

async function serveFallbackPage(request: Request, url: URL): Promise<Response> {
  // GitHub Pages "/indir/" (sondaki eğik çizgi) için 404 verir; her zaman
  // sayfanın kanonik adresini iste.
  const originUrl = new URL(url.toString());
  originUrl.pathname = DOWNLOAD_PATH;

  const originResponse = await fetch(new Request(originUrl.toString(), request));
  const response = new Response(originResponse.body, originResponse);
  for (const [name, value] of Object.entries(NO_STORE_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    // Route deseni geniş tutuldu; sadece tam yol bizim işimiz.
    if (!isDownloadPath(url.pathname) || (request.method !== "GET" && request.method !== "HEAD")) {
      return fetch(request);
    }

    const userAgent = request.headers.get("User-Agent");
    const platform = detectPlatform(userAgent);
    const campaign = sanitizeCampaign(url.searchParams.get(CAMPAIGN_PARAM));

    // Kampanya takibi: Cloudflare dashboard → Workers → egora-app-redirect → Logs
    console.log(
      JSON.stringify({
        event: "qr_redirect",
        kaynak: campaign ?? "(yok)",
        platform,
        country: request.headers.get("CF-IPCountry"),
      })
    );

    if (platform === "desktop") {
      return serveFallbackPage(request, url);
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: buildStoreUrl(platform, campaign),
        ...NO_STORE_HEADERS,
      },
    });
  },
};
