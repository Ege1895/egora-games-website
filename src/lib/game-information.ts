import content from "./game-information.json";
import type { Locale } from "@/lib/i18n/types";

export const legacyGames = {
  nublox: "Nublox",
  "the-process": "The Process",
  egoractive: "Egoractive",
} as const;
export const informationTopics = ["support", "privacy-policy"] as const;
export type InformationTopic = typeof informationTopics[number];
export type LegacyGame = keyof typeof legacyGames;
export const gameInformation = content;
export function isLegacyGame(slug: string): slug is LegacyGame {
  return Object.hasOwn(legacyGames, slug);
}
export function isInformationTopic(topic: string): topic is InformationTopic {
  return informationTopics.some(value => value === topic);
}
export function informationPath(slug: string, topic: InformationTopic, lang: Locale) {
  return `/games/${slug}/${topic}/${lang}/`;
}
