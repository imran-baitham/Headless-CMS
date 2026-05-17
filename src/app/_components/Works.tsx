import type { WorksSection } from "@/lib/content";
import { Eyebrow, Section } from "./Section";
import { Placeholder } from "./Placeholder";

type Props = { works: WorksSection };

export function Works({ works }: Props) {
  return (
    <Section id={works.id} divided>
      <div className="grid gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-3">
          <Eyebrow>{works.eyebrow}</Eyebrow>
        </div>
        <div className="md:col-span-9">
          <h2 className="max-w-[14ch] text-balance font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            {works.heading}
          </h2>
        </div>
      </div>

      <ul className="mt-20 grid grid-cols-1 gap-x-8 gap-y-20 md:mt-28 md:grid-cols-12">
        {works.items.map((item, i) => {
          // Asymmetric editorial grid: alternate between wide and offset cells.
          const layout =
            i % 4 === 0
              ? "md:col-span-7"
              : i % 4 === 1
                ? "md:col-span-5 md:col-start-8"
                : i % 4 === 2
                  ? "md:col-span-6 md:col-start-2"
                  : "md:col-span-5 md:col-start-8";

          return (
            <li key={item.slug} className={layout}>
              <Placeholder
                media={item.media}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl tracking-tight md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {item.client} — {item.discipline}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted">{item.year}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
