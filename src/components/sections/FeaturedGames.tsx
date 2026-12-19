"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GameShowcaseRow } from "@/components/ui/GameShowcaseRow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { GAMES } from "@/lib/mock-games";

export function FeaturedGames() {
  const { t } = useLocale();

  return (
    <section className="py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <Reveal>
          <SectionHeading
            eyebrow={t.featuredGames.eyebrow}
            title={t.featuredGames.title}
            description={t.featuredGames.description}
          />
        </Reveal>

        <div className="flex flex-col gap-16">
          {GAMES.filter((game) => game.slug !== "the-process").map((game, index) => (
            <Reveal key={game.slug} delay={index * 0.1}>
              <GameShowcaseRow game={game} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="flex justify-center">
          <Button href="/games" variant="secondary">
            {t.featuredGames.viewAll}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
