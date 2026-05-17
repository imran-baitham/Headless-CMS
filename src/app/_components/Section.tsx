import type { ReactNode } from "react";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Add a top hairline rule to visually separate from the previous section. */
  divided?: boolean;
};

/**
 * Section shell — owns the page's horizontal gutter and vertical rhythm.
 * Sections are the top-level scroll anchors of the page.
 */
export function Section({ id, children, className = "", divided = false }: Props) {
  return (
    <section
      id={id}
      className={`${divided ? "border-t border-rule" : ""} ${className}`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 md:px-12 md:py-32 lg:py-40">
        {children}
      </div>
    </section>
  );
}

type EyebrowProps = { children: ReactNode };

export function Eyebrow({ children }: EyebrowProps) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
      {children}
    </p>
  );
}
