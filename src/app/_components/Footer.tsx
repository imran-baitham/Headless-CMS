import type { Site } from "@/lib/content";

type Props = { site: Site };

export function Footer({ site }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-end md:justify-between md:px-12 md:py-12">
        <div>
          <p className="font-serif text-2xl tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{site.tagline}</p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <ul className="flex flex-wrap gap-6">
            {site.social.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm tracking-wide text-muted transition-colors hover:text-foreground"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
