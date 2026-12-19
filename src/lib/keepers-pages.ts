import information from "./keepers-information.json";
import type { Locale } from "@/lib/i18n/types";

export const keeperTopics = ["support", "privacy-policy", "account-deletion", "terms"] as const;
export type KeeperTopic = typeof keeperTopics[number];
export const keeperLabels: Record<KeeperTopic, Record<Locale, string>> = {
  terms: { en: "Terms of Service", tr: "Hizmet Şartları" },
  support: { en: "Support", tr: "Destek" },
  "privacy-policy": { en: "Privacy Policy", tr: "Gizlilik Politikası" },
  "account-deletion": { en: "Account Deletion", tr: "Hesap Silme" },
};
export const keeperDescriptions: Record<KeeperTopic, Record<Locale, string>> = {
  terms: {
    en: "Read the terms of service for Keepers Of Light gameplay, accounts and purchases.",
    tr: "Keepers Of Light oyun kullanımı, hesaplar ve satın almalar için hizmet şartlarını okuyun.",
  },
  support: {
    en: "Get help with Keepers Of Light puzzles, saved progress, purchases and account questions.",
    tr: "Keepers Of Light bulmacaları, kayıtlı ilerleme, satın almalar ve hesap soruları için destek alın.",
  },
  "privacy-policy": {
    en: "Learn how Keepers Of Light handles account, gameplay, optional social and diagnostic data.",
    tr: "Keepers Of Light hesap, oyun, isteğe bağlı sosyal ve tanılama verilerini nasıl işler, öğrenin.",
  },
  "account-deletion": {
    en: "Request deletion of your Keepers Of Light account and learn what data is removed.",
    tr: "Keepers Of Light hesabınızı silmeyi talep edin ve hangi verilerin kaldırıldığını öğrenin.",
  },
};
export const keeperContent = information;
export function isKeeperTopic(value: string): value is KeeperTopic {
  return keeperTopics.some(topic => topic === value);
}
export function isKeeperLocale(value: string): value is Locale {
  return value === "en" || value === "tr";
}
export function keeperPath(topic: KeeperTopic, lang: Locale) {
  return `/games/keepers-of-light/${topic}/${lang}/`;
}
