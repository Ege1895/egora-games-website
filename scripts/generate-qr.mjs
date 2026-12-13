// Egoractive QR kodlarını üretir.
//
//   node scripts/generate-qr.mjs                 → temel QR (parametresiz)
//   node scripts/generate-qr.mjs salon-afisi     → kampanya QR'ı (?k=salon-afisi)
//
// Çıktılar public/qr/ altına yazılır:
//   egoractive-qr.svg / egoractive-qr.png                  (temel)
//   egoractive-qr-salon-afisi.svg / egoractive-qr-salon-afisi.png (kampanya)
//
// Adres ve kampanya kuralları src/config/egoractive.mjs içinden gelir.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import {
  CAMPAIGN_PARAM,
  DOWNLOAD_URL,
  sanitizeCampaign,
} from "../src/config/egoractive.mjs";

const OUTPUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "qr");
const FILE_PREFIX = "egoractive-qr";

// M: ~%15 hasar toleransı, sade QR. Ortaya logo konulacaksa "H" yap.
const ERROR_CORRECTION_LEVEL = "M";
// Etraftaki boşluk (quiet zone), modül cinsinden. Standart en az 4 ister.
const QUIET_ZONE_MODULES = 4;
const PNG_WIDTH_PX = 1200;
// Koyu modül, açık zemin — ters ya da düşük kontrastlı renkler bazı okuyucularda okunmuyor.
const DARK_COLOR = "#000000";
const LIGHT_COLOR = "#ffffff";

const rawCampaign = process.argv[2];
const campaign = sanitizeCampaign(rawCampaign);

if (rawCampaign && !campaign) {
  console.error(
    `Geçersiz kampanya adı: "${rawCampaign}". Sadece harf, rakam, tire ve alt çizgi; en fazla 50 karakter.`
  );
  process.exit(1);
}

const qrUrl = campaign
  ? `${DOWNLOAD_URL}?${CAMPAIGN_PARAM}=${campaign}`
  : DOWNLOAD_URL;
const baseName = campaign ? `${FILE_PREFIX}-${campaign}` : FILE_PREFIX;

const options = {
  errorCorrectionLevel: ERROR_CORRECTION_LEVEL,
  margin: QUIET_ZONE_MODULES,
  color: { dark: DARK_COLOR, light: LIGHT_COLOR },
};

await mkdir(OUTPUT_DIR, { recursive: true });

const svg = await QRCode.toString(qrUrl, { ...options, type: "svg" });
const svgPath = join(OUTPUT_DIR, `${baseName}.svg`);
await writeFile(svgPath, svg);

const pngPath = join(OUTPUT_DIR, `${baseName}.png`);
await QRCode.toFile(pngPath, qrUrl, { ...options, type: "png", width: PNG_WIDTH_PX });

const { modules } = QRCode.create(qrUrl, { errorCorrectionLevel: ERROR_CORRECTION_LEVEL });

console.log(`İçerik : ${qrUrl}`);
console.log(`Boyut  : ${modules.size}×${modules.size} modül (+${QUIET_ZONE_MODULES} modül boşluk), seviye ${ERROR_CORRECTION_LEVEL}`);
console.log(`SVG    : ${svgPath}`);
console.log(`PNG    : ${pngPath} (${PNG_WIDTH_PX}×${PNG_WIDTH_PX} px)`);
