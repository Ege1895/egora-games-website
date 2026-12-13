"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientBackdrop } from "@/components/ui/GradientBackdrop";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { Locale } from "@/lib/i18n/types";
import { Game } from "@/types";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/config/egoractive.mjs";

// Resmi rozetler (Apple Marketing Tools ve Google Play badge sayfasından,
// değiştirilmeden): public/images/store-badges/official/
// Google PNG'leri rozetin etrafında şeffaf boşlukla geliyor ve bu boşluk TR/EN
// arasında farklı. Görünür rozet yüksekliği Apple'ınkiyle (48px) aynı olsun diye
// her PNG kendi boşluğu kadar büyütülüp negatif margin ile hizalanıyor.
const BADGE_HEIGHT_PX = 48;

const APP_STORE_BADGES: Record<Locale, { src: string; width: number; height: number }> = {
  tr: { src: "/images/store-badges/official/app-store-tr.svg", width: 151.29, height: 40 },
  en: { src: "/images/store-badges/official/app-store-en.svg", width: 119.66, height: 40 },
};

// padX/padY: PNG içindeki şeffaf boşluk (px, 646×250 görselde)
const GOOGLE_PLAY_BADGES: Record<Locale, { src: string; padX: number; padY: number }> = {
  tr: { src: "/images/store-badges/official/google-play-tr.png", padX: 0, padY: 29 },
  en: { src: "/images/store-badges/official/google-play-en.png", padX: 41, padY: 41 },
};
const GOOGLE_PLAY_PNG_WIDTH = 646;
const GOOGLE_PLAY_PNG_HEIGHT = 250;

const QR_SRC = "/qr/egoractive-qr.svg";

function GooglePlayBadge({ locale, alt }: { locale: Locale; alt: string }) {
  const badge = GOOGLE_PLAY_BADGES[locale];
  const scale = BADGE_HEIGHT_PX / (GOOGLE_PLAY_PNG_HEIGHT - 2 * badge.padY);

  return (
    <Image
      src={badge.src}
      alt={alt}
      width={GOOGLE_PLAY_PNG_WIDTH}
      height={GOOGLE_PLAY_PNG_HEIGHT}
      style={{
        height: GOOGLE_PLAY_PNG_HEIGHT * scale,
        width: "auto",
        margin: `${-badge.padY * scale}px ${-badge.padX * scale}px`,
        maxWidth: "none",
      }}
    />
  );
}

export function AppDownload({ app }: { app: Game }) {
  const { locale, t } = useLocale();
  const d = t.appDownload;
  const appStoreBadge = APP_STORE_BADGES[locale];

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <GradientBackdrop />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <Image
            src={app.coverImage}
            alt={`${app.title} logo`}
            width={112}
            height={112}
            priority
            className="h-24 w-24 rounded-[22%] shadow-lg ring-1 ring-border sm:h-28 sm:w-28"
          />
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {d.title.replace("{app}", app.title)}
          </h1>
          <p className="max-w-xl text-lg text-foreground-muted">{d.description}</p>

          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h2 className="sr-only">{d.storesHeading}</h2>
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href={APP_STORE_URL}
                className="inline-flex transition-transform hover:-translate-y-0.5"
              >
                <Image
                  src={appStoreBadge.src}
                  alt={d.appStoreBadgeAlt}
                  width={appStoreBadge.width}
                  height={appStoreBadge.height}
                  style={{ height: BADGE_HEIGHT_PX, width: "auto" }}
                />
              </a>
              <a
                href={PLAY_STORE_URL}
                className="inline-flex transition-transform hover:-translate-y-0.5"
              >
                <GooglePlayBadge locale={locale} alt={d.googlePlayBadgeAlt} />
              </a>
            </div>
          </div>

          <Link
            href={`/games/${app.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {d.detailsLink}
            <ArrowRightIcon aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-4 rounded-3xl border border-border bg-background-elevated p-6 text-center shadow-xl">
          {/* QR her temada beyaz zemin üzerinde kalır — koyu zeminde okunurluk düşer */}
          <div className="w-full rounded-2xl bg-white p-2">
            <Image
              src={QR_SRC}
              alt={d.qrAlt}
              width={256}
              height={256}
              className="h-auto w-full"
            />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">{d.qrHeading}</h2>
            <p className="mt-1 text-sm text-foreground-muted">{d.qrDescription}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
