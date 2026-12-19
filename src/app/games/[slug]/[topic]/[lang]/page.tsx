import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KeeperInformation } from "@/components/sections/KeeperInformation";
import { SITE_URL } from "@/lib/constants";
import { isKeeperLocale, keeperLabels } from "@/lib/keepers-pages";
import {
  gameInformation, informationPath, informationTopics, isInformationTopic,
  isLegacyGame, legacyGames,
} from "@/lib/game-information";

type Props = { params: Promise<{ slug: string; topic: string; lang: string }> };

export function generateStaticParams() {
  return Object.keys(legacyGames).flatMap(slug => informationTopics.flatMap(topic =>
    ["en", "tr"].map(lang => ({ slug, topic, lang }))
  ));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, topic, lang } = await params;
  if (!isLegacyGame(slug) || !isInformationTopic(topic) || !isKeeperLocale(lang)) notFound();
  const title = `${keeperLabels[topic][lang]} — ${legacyGames[slug]} | Egora Games`;
  const description = lang === "en"
    ? `${keeperLabels[topic][lang]} information for ${legacyGames[slug]}.`
    : `${legacyGames[slug]} için ${keeperLabels[topic][lang]} bilgileri.`;
  return {
    title, description,
    robots: { index: false, follow: false },
    alternates: {
      canonical: SITE_URL + informationPath(slug, topic, lang),
      languages: {
        en: SITE_URL + informationPath(slug, topic, "en"),
        tr: SITE_URL + informationPath(slug, topic, "tr"),
      },
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug, topic, lang } = await params;
  if (!isLegacyGame(slug) || !isInformationTopic(topic) || !isKeeperLocale(lang)) notFound();
  return <KeeperInformation slug={slug} gameTitle={legacyGames[slug]}
    topic={topic} lang={lang} html={gameInformation[slug][topic][lang].html} />;
}
