import type { Hero as HeroContent } from "@/lib/content";
import { Eyebrow, Section } from "./Section";
import { Placeholder } from "./Placeholder";

type Props = { hero: HeroContent };

export function Hero({ hero }: Props) {
  return (
    <Section id={hero.id} className="pt-12 md:pt-16">
      <div className="grid gap-12 md:gap-16">
        <Eyebrow>{hero.eyebrow}</Eyebrow>

        <h1 className="max-w-[18ch] text-balance text-[2.5rem] leading-none tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <span>{hero.headlineLead} </span>
          <span className="font-serif italic">{hero.headlineEmphasis}</span>
        </h1>

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-lg leading-relaxed text-muted md:text-xl">
              {hero.intro}
            </p>
          </div>
        </div>

        <Placeholder
          media={hero.media}
          priority
          sizes="(min-width: 1400px) 1400px, 100vw"
          className="mt-8"
        />
      </div>
    </Section>
  );
}
