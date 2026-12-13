// Egoractive mağaza bilgileri ve QR yönlendirme ayarları — TEK KAYNAK.
//
// Bu dosyayı üç yer kullanıyor:
//   - workers/app-redirect (Cloudflare Worker, sunucu tarafı 302 yönlendirmesi)
//   - src/app/games/egoractive/indir (masaüstü/yedek sayfa + istemci tarafı yönlendirme)
//   - scripts/generate-qr.mjs (QR kod üretimi)
// Düz .mjs olmasının sebebi bu: Node 20 ile doğrudan çalışan script de
// import edebiliyor. Mağaza linki/ID değişirse yalnızca buradaki değeri değiştir;
// basılı QR'lar etkilenmez çünkü QR içinde DOWNLOAD_URL (bu sitenin adresi) var.

export const ANDROID_PACKAGE_NAME = "com.egoragames.egoractive";
export const APP_STORE_ID = "6802342121";

export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_NAME}`;
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

export const SITE_ORIGIN = "https://egoragames.com";
// Değiştirirsen: workers/app-redirect/wrangler.toml içindeki route'u ve
// src/app altındaki sayfa klasörünü de taşı, QR'ları yeniden üret.
export const DOWNLOAD_PATH = "/games/egoractive/indir";
export const DOWNLOAD_URL = `${SITE_ORIGIN}${DOWNLOAD_PATH}`;

// Kampanya parametresi: /games/egoractive/indir?k=salon-afisi
export const CAMPAIGN_PARAM = "k";
// Sadece harf, rakam, tire, alt çizgi; en fazla 50 karakter. Uymayan değer yok sayılır.
export const CAMPAIGN_PATTERN_SOURCE = "^[A-Za-z0-9_-]{1,50}$";

// Arama motoru / önizleme botları yönlendirilmez, sayfayı görür.
export const BOT_PATTERN_SOURCE =
  "bot|crawl|spider|slurp|mediapartners|facebookexternalhit|embedly|quora link preview|pinterest|vkshare|w3c_validator|lighthouse";

/** @typedef {"ios" | "android" | "desktop"} StorePlatform */

/**
 * Kampanya değerini temizler. Geçersizse null döner.
 * @param {string | null | undefined} rawCampaign
 * @returns {string | null}
 */
export function sanitizeCampaign(rawCampaign) {
  if (!rawCampaign) {
    return null;
  }
  return new RegExp(CAMPAIGN_PATTERN_SOURCE).test(rawCampaign) ? rawCampaign : null;
}

/**
 * User-Agent'a göre hedef platformu bulur (sunucu tarafı).
 * iPadOS 13+ Safari kendini "Macintosh" olarak tanıttığı için burada "desktop"
 * döner; o durumu sayfadaki istemci script'i (maxTouchPoints) yakalar.
 * @param {string | null | undefined} userAgent
 * @returns {StorePlatform}
 */
export function detectPlatform(userAgent) {
  const ua = userAgent || "";
  if (new RegExp(BOT_PATTERN_SOURCE, "i").test(ua)) {
    return "desktop";
  }
  if (/Android/i.test(ua)) {
    return "android";
  }
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return "ios";
  }
  return "desktop";
}

/**
 * Hedef mağaza adresini üretir. Hedef her zaman sabit mağaza linklerinden
 * biridir; kullanıcı girdisi sadece temizlenmiş kampanya değeri olarak,
 * URL-encode edilerek sorgu parametresine girer (open redirect yok).
 * @param {"ios" | "android"} platform
 * @param {string | null} campaign sanitizeCampaign'den geçmiş değer
 * @returns {string}
 */
export function buildStoreUrl(platform, campaign) {
  if (platform === "android") {
    if (!campaign) {
      return PLAY_STORE_URL;
    }
    const referrer = `utm_source=${campaign}&utm_medium=qr`;
    return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
  }
  // App Store kampanya takibi (ct) yalnızca provider token (pt) ile çalışır;
  // pt bilinmediği için şimdilik eklenmiyor.
  return APP_STORE_URL;
}
