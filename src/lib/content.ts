/**
 * Content model — typed mock data.
 *
 * This file is the single source of truth for site copy and structure.
 * It is designed so a future Sanity (or Strapi) integration can replace
 * the exported values with async fetchers (`getSite`, `getWorks`, etc.)
 * without touching any component.
 *
 * Modeling principles (see .agents/skills/content-modeling-best-practices):
 *  - Content is data, not pages. Each section is structured by meaning.
 *  - Sections are addressable by stable `id` (anchor + future doc _id).
 *  - Media is described, not embedded. A `Placeholder` aspect ratio lets
 *    layout settle before real assets land.
 */

export type Ratio = "1/1" | "4/3" | "3/4" | "16/9" | "21/9" | "3/2" | "2/3";

export type MediaPlaceholder = {
  /** Editor-facing label so grey boxes are not anonymous in the CMS. */
  label: string;
  /** Aspect ratio reserved for the final image. */
  ratio: Ratio;
  /** Optional remote image URL. When absent, a grey placeholder is rendered. */
  src?: string;
  /** Alt text for accessibility. Defaults to `label` when omitted. */
  alt?: string;
  /** Optional caption shown beneath the image. */
  caption?: string;
};

export type NavLink = {
  label: string;
  /** In-page anchor (e.g. `#work`) or external URL. */
  href: string;
};

export type Site = {
  name: string;
  tagline: string;
  nav: NavLink[];
  social: NavLink[];
};

export type Hero = {
  id: "hero";
  eyebrow: string;
  /** Headline supports a leading sans phrase and a trailing serif phrase. */
  headlineLead: string;
  headlineEmphasis: string;
  intro: string;
  media: MediaPlaceholder;
};

export type Statement = {
  id: "statement";
  eyebrow: string;
  heading: string;
  body: string[];
  pillars: { title: string; body: string }[];
};

export type Work = {
  slug: string;
  title: string;
  client: string;
  year: number;
  discipline: string;
  media: MediaPlaceholder;
};

export type WorksSection = {
  id: "work";
  eyebrow: string;
  heading: string;
  items: Work[];
};

export type Contact = {
  id: "contact";
  eyebrow: string;
  heading: string;
  body: string;
  email: string;
  cta: { label: string; href: string };
};

// ─────────────────────────────────────────────────────────────────────────────
// Mock content
// ─────────────────────────────────────────────────────────────────────────────

export const site: Site = {
  name: "Studio Atelier",
  tagline:
    "An independent design practice working at the intersection of brand, print, and digital.",
  nav: [
    { label: "Index", href: "#hero" },
    { label: "Practice", href: "#statement" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Are.na", href: "https://are.na" },
    { label: "Email", href: "mailto:hello@example.com" },
  ],
};

export const hero: Hero = {
  id: "hero",
  eyebrow: "Est. 2019 — Independent Studio",
  headlineLead: "A practice in",
  headlineEmphasis: "considered design.",
  intro:
    "We build brands, books, and digital surfaces for ambitious clients across culture, fashion, and technology.",
  media: {
    label: "Hero cover artwork",
    ratio: "21/9",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2400",
    alt: "Minimal architectural facade in soft daylight",
  },
};

export const statement: Statement = {
  id: "statement",
  eyebrow: "01 — Practice",
  heading: "We treat restraint as a discipline, not a style.",
  body: [
    "Our work begins with listening. Every commission is built from the editorial outwards — typography first, structure second, surface last.",
    "We collaborate with founders, curators, and cultural institutions who value craft and the long view over the loudest screen in the room.",
  ],
  pillars: [
    {
      title: "Identity",
      body: "Marks, wordmarks, and the systems that hold them together — across print, packaging, and motion.",
    },
    {
      title: "Editorial",
      body: "Books, catalogues, and long-form digital surfaces engineered around the reader.",
    },
    {
      title: "Interface",
      body: "Quiet, performant websites and product surfaces, built with the same rigor as the printed page.",
    },
  ],
};

export const works: WorksSection = {
  id: "work",
  eyebrow: "02 — Selected Work",
  heading: "Recent commissions.",
  items: [
    {
      slug: "field-notes",
      title: "Field Notes Vol. III",
      client: "North Press",
      year: 2025,
      discipline: "Editorial, Print",
      media: {
        label: "Field Notes cover spread",
        ratio: "3/4",
        src: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&q=80&w=1200",
        alt: "Open editorial book on a neutral surface",
      },
    },
    {
      slug: "atrium",
      title: "Atrium",
      client: "Atrium Gallery",
      year: 2025,
      discipline: "Identity, Wayfinding",
      media: {
        label: "Atrium identity in situ",
        ratio: "4/3",
        src: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=1600",
        alt: "Empty gallery interior with monolithic concrete walls",
      },
    },
    {
      slug: "halcyon",
      title: "Halcyon Coffee",
      client: "Halcyon",
      year: 2024,
      discipline: "Packaging",
      media: {
        label: "Halcyon packaging suite",
        ratio: "1/1",
        src: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=1200",
        alt: "Minimal coffee packaging arranged in soft daylight",
      },
    },
    {
      slug: "meridian",
      title: "Meridian",
      client: "Meridian Capital",
      year: 2024,
      discipline: "Brand, Digital",
      media: {
        label: "Meridian website hero",
        ratio: "16/9",
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
        alt: "Spacious modern workspace with clean architectural lines",
      },
    },
  ],
};

export const contact: Contact = {
  id: "contact",
  eyebrow: "03 — Contact",
  heading: "Let's begin a conversation.",
  body: "We take on a small number of projects each year. If you have something in mind, we'd love to hear about it.",
  email: "hello@example.com",
  cta: { label: "Write to us", href: "mailto:hello@example.com" },
};
