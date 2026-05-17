import type { Site } from "@/lib/content";

type Props = { site: Site };

export function Nav({ site }: Props) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 py-4 md:px-12 md:py-5">
        <a
          href="#hero"
          className="font-serif text-lg tracking-tight md:text-2xl"
          aria-label={`${site.name} — back to top`}
        >
          {site.name}
        </a>
        {/* Primary nav: in-page anchors. Hidden on small screens — mobile users scroll. */}
        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="flex items-center gap-5 md:gap-10">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm tracking-wide text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Mobile fallback: a single CTA anchor to the contact section. */}
        <a
          href="#contact"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground sm:hidden"
        >
          Contact
        </a>
      </div>
      <div className="h-px w-full bg-rule" />
    </header>
  );
}
