// Egoractive antrenör tanıtım sunumu — egoragames.com/games/egoractive/antrenor
//
// Sunum herkese açık değil: yalnızca linkteki anahtarla (?t=...) açılır.
//   https://egoragames.com/games/egoractive/antrenor?t=<anahtar>
// Geçerli anahtarla gelen tarayıcıya bir çerez bırakılır; aynı cihazda
// sonraki açılışlarda anahtarsız adres de çalışır.
// Anahtar yoksa ya da geçersizse istek sitenin kendisine geçer ve normal 404
// sayfası döner; sayfanın var olduğu belli olmaz.
//
// Anahtarlar Worker secret'ı olarak durur (koda/repoya girmez):
//   ACCESS_TOKENS = "pilot-salon:<anahtar>,ahmet:<anahtar2>"
// Etiket sadece log'larda kimin açtığını görmek için. Bir kişinin erişimini
// kapatmak için anahtarını listeden çıkar (çerezi de geçersiz olur).
//
// Sunum HTML'i bayt bayt, gzip'lenmiş olarak gömülü; içeriğine dokunulmaz.
// Yanıtta "no-transform" olduğu için Cloudflare sıkıştırma yapmaz; sıkıştırmayı
// biz hazır gzip ile veririz. gzip desteklemeyen istemciye açıp göndeririz.
import presentationGzip from "../private/antrenor.html.gz";

export interface Env {
  ACCESS_TOKENS?: string;
}

const PRESENTATION_PATH = "/games/egoractive/antrenor";
const TOKEN_PARAM = "t";
const COOKIE_NAME = "egoractive_sunum";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 90;

// Sunum tamamen kendi içinde: satır içi script/style ve data: görseller.
// Bunun dışında hiçbir kaynağa izin yok.
const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline' data:",
  "img-src data:",
  "font-src data:",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

const PRIVATE_HEADERS: Record<string, string> = {
  "X-Robots-Tag": "noindex, nofollow",
  // Anahtar adres çubuğunda durur; başka sitelere Referer ile sızmasın.
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
};

let cachedEtag: Promise<string> | null = null;

function getEtag(): Promise<string> {
  cachedEtag ??= crypto.subtle.digest("SHA-256", presentationGzip).then((digest) => {
    const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    return `"${hex.slice(0, 32)}"`;
  });
  return cachedEtag;
}

function acceptsGzip(request: Request): boolean {
  return /\bgzip\b/i.test(request.headers.get("Accept-Encoding") ?? "");
}

function isPresentationPath(pathname: string): boolean {
  return pathname === PRESENTATION_PATH || pathname === `${PRESENTATION_PATH}/`;
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("Cookie");
  if (!header) {
    return null;
  }
  for (const part of header.split(";")) {
    const separator = part.indexOf("=");
    if (separator > 0 && part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim();
    }
  }
  return null;
}

function parseTokens(raw: string | undefined): { label: string; token: string }[] {
  if (!raw) {
    return [];
  }
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const separator = entry.lastIndexOf(":");
      return separator > 0
        ? { label: entry.slice(0, separator), token: entry.slice(separator + 1) }
        : { label: "(etiketsiz)", token: entry };
    })
    .filter((entry) => entry.token.length > 0);
}

async function sha256(value: string): Promise<ArrayBuffer> {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
}

// Sabit süreli karşılaştırma: anahtar tahmin edilmeye karşı zamanlama bilgisi vermez.
async function findTokenLabel(candidate: string, env: Env): Promise<string | null> {
  const candidateHash = await sha256(candidate);
  let matchedLabel: string | null = null;
  for (const { label, token } of parseTokens(env.ACCESS_TOKENS)) {
    const tokenHash = await sha256(token);
    if (crypto.subtle.timingSafeEqual(candidateHash, tokenHash) && matchedLabel === null) {
      matchedLabel = label;
    }
  }
  return matchedLabel;
}

async function serveNotFound(request: Request): Promise<Response> {
  // Sitenin kendi 404 sayfası (GitHub Pages bu yolda dosya bulamaz).
  const originResponse = await fetch(request);
  const response = new Response(originResponse.body, originResponse);
  response.headers.set("Cache-Control", "no-store");
  for (const [name, value] of Object.entries(PRIVATE_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (!isPresentationPath(url.pathname) || (request.method !== "GET" && request.method !== "HEAD")) {
      return fetch(request);
    }

    const tokenFromUrl = url.searchParams.get(TOKEN_PARAM);
    const tokenFromCookie = readCookie(request, COOKIE_NAME);
    const candidate = tokenFromUrl ?? tokenFromCookie;
    const label = candidate ? await findTokenLabel(candidate, env) : null;

    console.log(
      JSON.stringify({
        event: "sunum_erisim",
        izin: label !== null,
        kisi: label,
        kaynak: tokenFromUrl ? "link" : tokenFromCookie ? "cerez" : "yok",
        country: request.headers.get("CF-IPCountry"),
      })
    );

    if (label === null || candidate === null) {
      return serveNotFound(request);
    }

    const etag = await getEtag();
    const headers = new Headers({
      "Content-Type": "text/html; charset=utf-8",
      // Her açılışta sunucuya sorulur; değişmediyse 304 ile hızlı döner.
      // no-transform: Cloudflare (ör. Web Analytics beacon'ı) sayfaya bir şey
      // eklemesin; dosya tarayıcıya bayt bayt aynı ulaşsın, CSP hatası olmasın.
      "Cache-Control": "private, no-cache, no-transform",
      ETag: etag,
      Vary: "Cookie, Accept-Encoding",
      "Content-Security-Policy": CONTENT_SECURITY_POLICY,
      ...PRIVATE_HEADERS,
    });

    if (tokenFromUrl && tokenFromUrl !== tokenFromCookie) {
      headers.append(
        "Set-Cookie",
        `${COOKIE_NAME}=${tokenFromUrl}; Path=${PRESENTATION_PATH}; Max-Age=${COOKIE_MAX_AGE_SECONDS}; HttpOnly; Secure; SameSite=Lax`
      );
    }

    if (request.headers.get("If-None-Match") === etag) {
      return new Response(null, { status: 304, headers });
    }

    const useGzip = acceptsGzip(request);
    let body: BodyInit | null = null;
    if (useGzip) {
      headers.set("Content-Encoding", "gzip");
      body = presentationGzip;
    } else {
      body = new Response(presentationGzip).body!.pipeThrough(new DecompressionStream("gzip"));
    }

    return new Response(request.method === "HEAD" ? null : body, {
      status: 200,
      headers,
      // Gövde zaten gzip; çalışma ortamı tekrar sıkıştırmasın.
      encodeBody: useGzip ? "manual" : "automatic",
    });
  },
};
