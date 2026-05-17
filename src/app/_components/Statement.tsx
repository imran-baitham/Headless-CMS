import type { Statement as StatementContent } from "@/lib/content";
import { Eyebrow, Section } from "./Section";

type Props = { statement: StatementContent };

export function Statement({ statement }: Props) {
  return (
    <Section id={statement.id} divided>
      <div className="grid gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-3">
          <Eyebrow>{statement.eyebrow}</Eyebrow>
        </div>

        <div className="md:col-span-9">
          <h2 className="max-w-[20ch] text-balance font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            {statement.heading}
          </h2>

          <div className="mt-12 grid max-w-2xl gap-6 text-lg leading-relaxed text-muted md:text-xl">
            {statement.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-20 grid gap-12 border-t border-rule pt-12 md:grid-cols-3 md:gap-8">
            {statement.pillars.map((pillar, i) => (
              <div key={pillar.title}>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl tracking-tight">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
