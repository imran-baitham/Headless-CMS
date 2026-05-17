import type { Contact as ContactContent } from "@/lib/content";
import { Eyebrow, Section } from "./Section";

type Props = { contact: ContactContent };

export function Contact({ contact }: Props) {
  return (
    <Section id={contact.id} divided>
      <div className="grid gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-3">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
        </div>

        <div className="md:col-span-9">
          <h2 className="max-w-[18ch] text-balance font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            {contact.heading}
          </h2>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {contact.body}
          </p>

          <div className="mt-14">
            <a
              href={contact.cta.href}
              className="group inline-flex max-w-full items-baseline gap-3 break-all border-b border-foreground pb-2 font-serif text-2xl tracking-tight transition-opacity hover:opacity-60 sm:text-3xl md:text-5xl"
            >
              <span>{contact.email}</span>
              <span className="font-sans text-base transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
