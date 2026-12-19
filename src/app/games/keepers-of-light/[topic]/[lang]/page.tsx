import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KeeperInformation } from "@/components/sections/KeeperInformation";
import { SITE_URL } from "@/lib/constants";
import {
  isKeeperLocale, isKeeperTopic, keeperContent, keeperDescriptions,
  keeperLabels, keeperPath, keeperTopics,
} from "@/lib/keepers-pages";

type Props = { params: Promise<{ topic: string; lang: string }> };

export function generateStaticParams() {
  return keeperTopics.flatMap(topic => ["en", "tr"].map(lang => ({ topic, lang })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, lang } = await params;
  if (!isKeeperTopic(topic) || !isKeeperLocale(lang)) notFound();
  const title = `${keeperLabels[topic][lang]} — Keepers Of Light | Egora Games`;
  const description = keeperDescriptions[topic][lang];
  const canonical = SITE_URL + keeperPath(topic, lang);
  return {
    title, description,
    alternates: {
      canonical,
      languages: {
        en: SITE_URL + keeperPath(topic, "en"),
        tr: SITE_URL + keeperPath(topic, "tr"),
      },
    },
    openGraph: { title, description, url: canonical, locale: lang === "tr" ? "tr_TR" : "en_US" },
  };
}

export default async function Page({ params }: Props) {
  const { topic, lang } = await params;
  if (!isKeeperTopic(topic) || !isKeeperLocale(lang)) notFound();
  return <KeeperInformation topic={topic} lang={lang} html={keeperContent[topic][lang].html} />;
}
