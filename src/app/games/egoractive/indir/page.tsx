import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppDownload } from "@/components/sections/AppDownload";
import { buildMetadata } from "@/lib/seo";
import { getGameBySlug } from "@/lib/mock-games";
import {
  APP_STORE_URL,
  BOT_PATTERN_SOURCE,
  CAMPAIGN_PARAM,
  CAMPAIGN_PATTERN_SOURCE,
  DOWNLOAD_PATH,
  PLAY_STORE_URL,
} from "@/config/egoractive.mjs";

// QR kodun hedefi. Telefonlar normalde bu sayfayı hiç görmez: Cloudflare
// Worker (workers/app-redirect) iPhone/Android'i doğrudan mağazaya 302'ler.
// Sayfayı görenler: masaüstü, botlar, kendini Mac gibi tanıtan iPad'ler ve
// (Worker devre dışıysa) herkes.
export const metadata: Metadata = buildMetadata({
  title: "Download Egoractive",
  description:
    "Download Egoractive, the management app for gyms and personal-training studios, on the App Store or Google Play.",
  path: DOWNLOAD_PATH,
  image: "/images/games/egoractive/og-image.jpg",
});

// İstemci tarafı yönlendirme. Sayfa çizilmeden, HTML ayrıştırılırken çalışır.
//  - iPadOS 13+ Safari UA'sı "Macintosh" der; dokunmatik nokta sayısından ayırt edilir.
//  - Worker çalışmıyorsa iPhone/Android için yedek olarak da yönlendirir.
//  - Aynı sekmede bir kez yönlendirir: mağaza açılamazsa (ör. Google servisleri
//    olmayan Huawei) kullanıcı geri döndüğünde rozetli sayfayı görür.
// Mağaza adresi kuralları buildStoreUrl (src/config/egoractive.mjs) ile aynı;
// değiştirirsen ikisini birlikte değiştir.
const REDIRECT_CONFIG = {
  ios: APP_STORE_URL,
  play: PLAY_STORE_URL,
  param: CAMPAIGN_PARAM,
  pattern: CAMPAIGN_PATTERN_SOURCE,
  bot: BOT_PATTERN_SOURCE,
  key: "egoractive-store-redirected",
};

const REDIRECT_SCRIPT = `(function(c){try{
var ua=navigator.userAgent||"";
if(new RegExp(c.bot,"i").test(ua))return;
var p=null;
if(/Android/i.test(ua))p="android";
else if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))p="ios";
if(!p)return;
try{if(sessionStorage.getItem(c.key))return;sessionStorage.setItem(c.key,"1");}catch(e){}
var k=new URLSearchParams(location.search).get(c.param);
if(!k||!new RegExp(c.pattern).test(k))k=null;
var u=p==="ios"?c.ios:(k?c.play+"&referrer="+encodeURIComponent("utm_source="+k+"&utm_medium=qr"):c.play);
location.replace(u);
}catch(e){}})(${JSON.stringify(REDIRECT_CONFIG)});`;

export default function EgoractiveDownloadPage() {
  const app = getGameBySlug("egoractive");

  if (!app) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col">
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <AppDownload app={app} />
    </main>
  );
}
