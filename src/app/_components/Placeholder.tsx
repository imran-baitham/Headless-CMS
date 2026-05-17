import Image from "next/image";
import type { MediaPlaceholder, Ratio } from "@/lib/content";

const ratioClass: Record<Ratio, string> = {
  "1/1": "aspect-square",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "16/9": "aspect-[16/9]",
  "21/9": "aspect-[21/9]",
  "3/2": "aspect-[3/2]",
  "2/3": "aspect-[2/3]",
};

type Props = {
  media: MediaPlaceholder;
  /** When true and no image is set, the corner label is rendered. */
  showLabel?: boolean;
  /** Whether this is above-the-fold (sets `next/image` priority). */
  priority?: boolean;
  /** Responsive `sizes` attribute passed through to `next/image`. */
  sizes?: string;
  className?: string;
};

/**
 * Renders a piece of media.
 *
 * - When `media.src` is set, renders an optimized `next/image` with a subtle
 *   zoom-on-hover treatment.
 * - When `media.src` is absent, falls back to a labeled grey placeholder
 *   reserving the same aspect ratio so layout is stable.
 */
export function Placeholder({
  media,
  showLabel = true,
  priority = false,
  sizes = "(min-width: 1400px) 1400px, 100vw",
  className = "",
}: Props) {
  const hasImage = Boolean(media.src);

  return (
    <figure className={className}>
      <div
        className={`group relative w-full ${ratioClass[media.ratio]} overflow-hidden ${hasImage ? "bg-foreground/5" : "bg-placeholder"
          }`}
        role="img"
        aria-label={media.alt ?? media.label}
      >
        {hasImage ? (
          <Image
            src={media.src as string}
            alt={media.alt ?? media.label}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-1200 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <>
            {showLabel ? (
              <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.18em] text-placeholder-fg">
                {media.label}
              </span>
            ) : null}
            <span className="absolute right-3 bottom-3 font-mono text-[10px] uppercase tracking-[0.18em] text-placeholder-fg">
              {media.ratio}
            </span>
          </>
        )}
      </div>
      {media.caption ? (
        <figcaption className="mt-3 text-sm text-muted">{media.caption}</figcaption>
      ) : null}
    </figure>
  );
}
