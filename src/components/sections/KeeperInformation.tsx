"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { Locale } from "@/lib/i18n/types";
import { keeperLabels, keeperPath, keeperTopics, type KeeperTopic } from "@/lib/keepers-pages";
import styles from "./KeeperInformation.module.css";

export function KeeperInformation({ topic, lang, html }: {
  topic: KeeperTopic; lang: Locale; html: string;
}) {
  const { setLocale } = useLocale();
  useEffect(() => {
    setLocale(lang);
    document.documentElement.lang = lang;
    // Synchronize the site language when entering a language-specific URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  const other = lang === "en" ? "tr" : "en";
  return (
    <main lang={lang} className={styles.content}>
      <nav aria-label={lang === "en" ? "Language" : "Dil"} className={styles.language}>
        <Link href={keeperPath(topic, other)} hrefLang={other} lang={other}
          onClick={() => setLocale(other)}>
          {other === "tr" ? "Türkçe" : "English"}
        </Link>
      </nav>
      {/* Trusted, bundled source documents from the game project. */}
      <article dangerouslySetInnerHTML={{ __html: html }} />
      <footer>
        <nav aria-label="Keepers Of Light">
          {keeperTopics.map(item => (
            <Link key={item} href={keeperPath(item, lang)}
              aria-current={item === topic ? "page" : undefined}>
              {keeperLabels[item][lang]}
            </Link>
          ))}
          <Link href="/games/keepers-of-light">{lang === "en" ? "Game details" : "Oyun detayları"}</Link>
          <Link href="/games">{lang === "en" ? "All Games" : "Tüm Oyunlar"}</Link>
        </nav>
        <p>Keepers Of Light — Egora Games</p>
      </footer>
    </main>
  );
}
