import { Game } from "@/types";
import {
  APP_STORE_URL as EGORACTIVE_APP_STORE_URL,
  PLAY_STORE_URL as EGORACTIVE_PLAY_STORE_URL,
} from "@/config/egoractive.mjs";

export const GAMES: Game[] = [
  {
    slug: "keepers-of-light",
    title: "Keepers Of Light",
    tagline: { en: "Guide the light, restore the cities.", tr: "Işığa yön ver, şehirleri yeniden aydınlat." },
    description: {
      en: "Guide beams of light through intricate puzzles, restore landmarks and explore cities around the world in Keepers Of Light, a mobile puzzle adventure.",
      tr: "Keepers Of Light'ta ışık huzmelerini karmaşık bulmacalardan geçir, simgesel yapıları yeniden aydınlat ve dünyanın farklı şehirlerini keşfet.",
    },
    coverImage: "/images/games/keepers-of-light/icon.png",
    bannerImage: "/images/games/keepers-of-light/banner.jpg",
    ogImage: "/images/games/keepers-of-light/og-image.jpg",
    screenshots: { en: [], tr: [] },
    genre: { en: "Light Puzzle / Puzzle Adventure", tr: "Işık Bulmacası / Bulmaca Macerası" },
    platforms: ["Mobile"],
    features: [
      { en: "Guide beams of light to their targets", tr: "Işık huzmelerini hedeflerine yönlendir" },
      { en: "Rotate mirrors to redirect light through puzzles", tr: "Aynaları döndürerek ışığı bulmacalarda yönlendir" },
      { en: "Explore city maps and restore landmarks", tr: "Şehir haritalarını keşfet ve simgesel yapıları yeniden aydınlat" },
      { en: "Earn stars by completing levels and track your progress", tr: "Bölümleri tamamlayarak yıldız kazan ve ilerlemeni takip et" },
    ],
    storeLinks: [{ label: "App Store" }, { label: "Google Play" }],
  },
  {
    slug: "nublox",
    title: "Nublox",
    tagline: {
      en: "The moment to blast is in your hands",
      tr: "Patlaman gereken an, senin elinde",
    },
    description: {
      en: "Nublox adds a fresh twist to the classic block-blast formula: when a row or column fills up, the blocks don't clear themselves. Once Blast Mode kicks in, you have to manually clear the filled blocks within a short time limit — equal parts strategy and reflex. Some blocks become 'hardened' and need to be cleared twice, and the grid grows from 4x4 to 8x8 as you progress. Free to download.",
      tr: "Nublox, klasik blok bulmaca (block blast) formülüne özgün bir mekanik ekliyor: satır ya da sütun dolduğunda bloklar kendiliğinden patlamıyor. Blast Mode devreye girdiğinde, kısa bir süre içinde dolu blokları elinle patlatman gerekiyor — hem strateji hem refleks bir arada. Bazı bloklar iki kez patlatılması gereken 'katılaşmış' bloklara dönüşüyor, ızgara da ilerledikçe 4x4'ten 8x8'e büyüyor. Ücretsiz indirilebilir.",
    },
    // Görseller nublox reposundan alındı: icon = assets/icon/app_icon.png,
    // banner = store screenshot'larından üretilen key art kompozisyonu.
    coverImage: "/images/games/nublox/icon.png",
    bannerImage: "/images/games/nublox/banner.jpg",
    ogImage: "/images/games/nublox/og-image.jpg",
    screenshots: {
      en: [1, 2, 3, 4, 5, 6].map((i) => `/images/games/nublox/screenshots/en/${i}.webp`),
      tr: [1, 2, 3, 4, 5, 6].map((i) => `/images/games/nublox/screenshots/tr/${i}.webp`),
    },
    genre: { en: "Block Puzzle", tr: "Blok Bulmaca" },
    platforms: ["Mobile"],
    features: [
      {
        en: "SURGE 🔥 — Chain-clear blocks by dragging your finger across them during Blast Mode",
        tr: "SURGE 🔥 — Blast Mode'da parmağını bloklar üzerinde gezdirerek zincirleme patlatma yap",
      },
      {
        en: "FREEZE ❄️ — Pause the Blast timer for a few seconds to catch your breath",
        tr: "FREEZE ❄️ — Blast süresini birkaç saniye durdurup nefes alacak zaman kazan",
      },
      {
        en: "NOVA ✨ — The most powerful move: clear the entire board with a single tap",
        tr: "NOVA ✨ — Tek dokunuşla tüm tahtayı temizleyen en güçlü hamle",
      },
      {
        en: "7-day reward streak — protect your streak with an ad or a power if you miss a day",
        tr: "7 günlük ödül serisi — kaçırırsan reklam ya da güçle serini koru",
      },
      {
        en: "Daily Challenge — everyone solves the same puzzle on the same day",
        tr: "Günlük Meydan Okuma — herkes aynı gün aynı bulmacayı çözüyor",
      },
      {
        en: "5-league weekly ranking system, from Bronze to Diamond",
        tr: "Bronz'dan Elmas'a 5 ligli haftalık sıralama sistemi",
      },
      {
        en: "Global, daily, weekly, and league leaderboards — progress syncs across devices",
        tr: "Global, günlük, haftalık ve lig bazlı liderlik tabloları — ilerleme cihazlar arası senkronize",
      },
    ],
    // App Store: production/yayında. Google Play: inceleme sürecinde (url yok -> Coming Soon).
    storeLinks: [
      { label: "App Store", url: "https://apps.apple.com/app/id6779168759" },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.egoragames.nublox&pcampaignid=web_share",
      },
    ],
  },
  {
    slug: "the-process",
    title: "The Process",
    tagline: {
      en: "Connect, grow, reboot.",
      tr: "Bağla, büyüt, reboot et.",
    },
    description: {
      en: "The Process is an idle simulation where you connect production stations with pipes on a steampunk factory board to build production chains. Grow your output, upgrade your stations, unlock new station types — and once you hit a certain threshold, 'reboot' to earn a permanent multiplier and grow even faster next run. The game is deliberately balanced at 60% idle / 40% active: you don't have to stay glued to the screen, but your taps aren't wasted either. A game that's there when you need to tap, and leaves you alone when you don't.",
      tr: "The Process, steampunk bir fabrika panosunda üretim istasyonlarını boru hatlarıyla birbirine bağlayıp üretim zincirleri kurduğun bir idle simülasyon. Üretimini büyüt, istasyonlarını yükselt, yeni istasyon tiplerinin kilidini aç — ve belirli bir eşiğe ulaştığında 'reboot' yaparak kalıcı bir çarpan kazan, bir sonraki turda çok daha hızlı büyü. Oyun bilinçli olarak %60 idle / %40 aktif dengesinde tasarlandı: ekrana kilitlenmene gerek yok, ama dokunuşların da boşa gitmiyor. Sabırlı büyümeyi ödüllendiren, dokunman gerektiğinde orada olan ama gerekmediğinde seni rahat bırakan bir oyun.",
    },
    // Görseller the_process reposundan alındı: icon = store_assets/play_icon_512.png,
    // ekran görüntüleri = Store Görselleri/IOS/Iphone (EN/TR, sahneye göre eşleştirildi).
    coverImage: "/images/games/the-process/icon.png",
    bannerImage: "/images/games/the-process/banner.jpg",
    ogImage: "/images/games/the-process/og-image.jpg",
    screenshots: {
      en: [1, 2, 3, 4, 5, 6, 7].map((i) => `/images/games/the-process/screenshots/en/${i}.webp`),
      tr: [1, 2, 3, 4, 5, 6, 7].map((i) => `/images/games/the-process/screenshots/tr/${i}.webp`),
    },
    genre: { en: "Idle Simulation", tr: "Idle Simülasyon" },
    platforms: ["Mobile"],
    features: [
      {
        en: "Two-tier prestige: grow with Reboot, then unlock permanent 'Aether' currency and the exclusive Aether Conduit node through Ascension at the endgame",
        tr: "İki katmanlı prestij: Reboot ile büyü, ileri seviyede Ascension ile kalıcı 'Aether' kaynağı ve özel Aether Conduit node'unun kilidini aç",
      },
      {
        en: "Blueprint Perk Tree — a permanent skill tree with 3 branches and 4 tiers, filled in with points earned from reboots",
        tr: "Blueprint Perk Ağacı — reboot'larda kazanılan puanlarla doldurulan 3 dal, 4 kademelik kalıcı yetenek ağacı",
      },
      {
        en: "Daily Contract Board and the weekly Foreman's Trial for short-term goals and bonus rewards",
        tr: "Günlük Kontrat Panosu ve haftalık Foreman's Trial ile kısa vadeli hedefler ve ek ödüller",
      },
      {
        en: "Shift Log tracks your daily login streak; Achievements and Node Mastery drive long-term progression",
        tr: "Vardiya Defteri ile günlük giriş serisi, Achievement ve Node Mastery ile uzun vadeli ilerleme",
      },
      {
        en: "Compare your output with other players on the leaderboard",
        tr: "Liderlik tablosunda diğer oyuncularla üretimini karşılaştır",
      },
      {
        en: "Earnable pipe color palettes and node skins — never sold, only unlocked through in-game achievements",
        tr: "Kazanılabilir boru renk paletleri ve node skinleri — satılmaz, yalnızca oyun içi başarımla açılır",
      },
      {
        en: "Factory Ledger gives you detailed production statistics",
        tr: "Fabrika Defteri'nde detaylı üretim istatistikleri",
      },
      {
        en: "A respectful monetization model: rewarded ads are entirely optional, there's no progress-purchase pack, and notifications are capped at 2 per day",
        tr: "Saygılı gelir modeli: rewarded reklamlar tamamen isteğe bağlı, ilerleme satın alma paketi yok, günde en fazla 2 bildirim",
      },
    ],
    // Her iki mağazada da test sürecinde (url yok -> Coming Soon).
    storeLinks: [
      {
        label: "App Store",
        url: "https://apps.apple.com/tr/app/the-process-foundry/id6794467330",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.egoragames.theprocess&pcampaignid=web_share",
      },
    ],
  },
  {
    slug: "egoractive",
    kind: "app",
    title: "Egoractive",
    tagline: {
      en: "Run your gym from one app",
      tr: "Salonunu tek uygulamadan yönet",
    },
    description: {
      en: "Egoractive is a management app for gyms and personal-training studios. Admins, trainers and members each get their own experience inside a single app: manage members, packages and a live session calendar, keep an eye on revenue, expenses and trainer performance, let members confirm their attendance, track body measurements and reward progress with badges. Every gym can set its own logo and theme colors, and the app works in both English and Turkish.",
      tr: "Egoractive, spor salonları ve PT stüdyoları için bir yönetim uygulaması. Yönetici, antrenör ve üye rollerinin her biri tek uygulama içinde kendi deneyimine sahip: üyeleri, paketleri ve canlı ders takvimini yönetin, ciro, gider ve antrenör performansını takip edin, üyeler derse katılımını onaylasın, ölçümlerini izlesin ve gelişimini rozetlerle ödüllendirsin. Her salon kendi logosunu ve tema renklerini belirleyebilir; uygulama Türkçe ve İngilizce çalışır.",
    },
    coverImage: "/images/games/egoractive/icon.png",
    bannerImage: "/images/games/egoractive/banner.jpg",
    ogImage: "/images/games/egoractive/og-image.jpg",
    screenshotStyle: "flat",
    screenshots: {
      en: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `/images/games/egoractive/screenshots/en/${i}.webp`),
      tr: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `/images/games/egoractive/screenshots/tr/${i}.webp`),
    },
    genre: { en: "Gym Management", tr: "Spor Salonu Yönetimi" },
    platforms: ["Mobile"],
    features: [
      {
        en: "Three roles, one app — separate Admin, Trainer and Member experiences",
        tr: "Tek uygulamada üç rol — Yönetici, Antrenör ve Üye için ayrı deneyimler",
      },
      {
        en: "Live session calendar with trainer schedules and one-tap booking",
        tr: "Antrenör programlarıyla canlı ders takvimi ve tek dokunuşla rezervasyon",
      },
      {
        en: "Member and package management — sign up a new member and pick a package in seconds",
        tr: "Üye ve paket yönetimi — yeni üyeyi kaydedin, paketi saniyeler içinde seçin",
      },
      {
        en: "Revenue, expenses, payments and trainer performance at a glance",
        tr: "Ciro, gider, ödemeler ve antrenör performansı tek bakışta",
      },
      {
        en: "Attendance confirmation: members tell you if they are coming",
        tr: "Katılım onayı: üyeler derse gelip gelmeyeceğini bildirir",
      },
      {
        en: "Body measurement tracking with progress charts and achievement badges",
        tr: "İlerleme grafikleriyle vücut ölçüm takibi ve başarı rozetleri",
      },
      {
        en: "Your gym, your brand — custom logo and theme colors, in English and Turkish",
        tr: "Senin salonun, senin markan — özel logo ve tema renkleri, Türkçe ve İngilizce",
      },
    ],
    storeLinks: [
      // Linkler tek kaynaktan: src/config/egoractive.mjs
      { label: "App Store", url: EGORACTIVE_APP_STORE_URL },
      { label: "Google Play", url: EGORACTIVE_PLAY_STORE_URL },
    ],
  },
];

export function getGameBySlug(slug: string) {
  return GAMES.find((game) => game.slug === slug);
}

export function getGameStatus(game: Game): "live" | "comingSoon" {
  return game.storeLinks.some((link) => link.url) ? "live" : "comingSoon";
}
