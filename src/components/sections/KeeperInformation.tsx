"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { Locale } from "@/lib/i18n/types";
import { keeperLabels, keeperPath, keeperTopics, type KeeperTopic } from "@/lib/keepers-pages";
import { informationTopics, type InformationTopic } from "@/lib/game-information";
import styles from "./KeeperInformation.module.css";

export function KeeperInformation({ topic, lang, html, slug = "keepers-of-light", gameTitle = "Keepers Of Light" }: {
  topic: KeeperTopic; lang: Locale; html: string; slug?: string; gameTitle?: string;
}) {
  const { setLocale } = useLocale();
  useEffect(() => {
    setLocale(lang);
    document.documentElement.lang = lang;
    // Synchronize the site language when entering a language-specific URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  const other = lang === "en" ? "tr" : "en";
  const isKeepers = slug === "keepers-of-light";
  const topics = isKeepers ? keeperTopics : informationTopics;
  const path = (item: KeeperTopic | InformationTopic, locale: Locale) =>
    isKeepers ? keeperPath(item, locale) : `/games/${slug}/${item}/${locale}/`;
  return (
    <main lang={lang} className={styles.content}>
      <nav aria-label={lang === "en" ? "Language" : "Dil"} className={styles.language}>
        <Link href={path(topic, other)} hrefLang={other} lang={other}
          onClick={() => setLocale(other)}>
          {other === "tr" ? "Türkçe" : "English"}
        </Link>
      </nav>
      {/* Trusted, bundled source documents from the game project. */}
      <article dangerouslySetInnerHTML={{ __html: html }} />
      <footer>
        <nav aria-label={gameTitle}>
          {topics.map(item => (
            <Link key={item} href={path(item, lang)}
              aria-current={item === topic ? "page" : undefined}>
              {keeperLabels[item][lang]}
            </Link>
          ))}
          {slug === "egoractive" && (
            <>
              <Link href={`/games/egoractive/terms-of-use/${lang}/`}>
                {lang === "en" ? "Terms of Use" : "Kullanım Şartları"}
              </Link>
              <Link href="/games/egoractive/account-deletion">
                {keeperLabels["account-deletion"][lang]}
              </Link>
            </>
          )}
          <Link href={`/games/${slug}`}>{lang === "en" ? "Game details" : "Oyun detayları"}</Link>
          <Link href="/games">{lang === "en" ? "All Games" : "Tüm Oyunlar"}</Link>
        </nav>
        <p>{gameTitle} — Egora Games</p>
      </footer>
    </main>
  );
}
