import { RiPlayFill } from "@remixicon/react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { cn } from "@/utils/cn";

/**
 * A vodcast episode. On desktop one card is `open` (wide, with details) and the others are narrow
 * with only their title; on phones and tablets every card shows its details.
 */
export default function EpisodeCard({ episode, open, onOpen, onPlay, className }) {
  const { title, text, minutes, image, alt, focus = 50 } = episode;

  // Only when the mouse itself moves, not when the page scrolls a card under a resting mouse
  const openOnHover = (event) => {
    if (!open && event.pointerType === "mouse" && (event.movementX || event.movementY)) onOpen();
  };

  return (
    <article
      onPointerMove={openOnHover}
      className={cn(
        "group relative h-106 w-79.5 shrink-0 snap-start overflow-hidden rounded-episode text-paper transition-[flex-grow] duration-900 ease-out-expo md:h-125 md:w-0 md:shrink md:basis-0 tablet:h-118 tablet:w-88",
        open ? "md:grow-[3.18]" : "md:grow",
        className,
      )}
    >
      {/*
        Desktop: as wide as the open card, so the photo doesn't rescale while the card opens. It
        slides so that `focus` (percent from its left) is in the middle of the closed card.
      */}
      <Photo
        tone="green"
        src={image}
        alt={alt}
        width={930}
        height={664}
        sizes="(width >= 64rem) 49vw, (width >= 37.5rem) 46vw, 80vw"
        style={{ "--focus": `-${open ? 50 : focus}%` }}
        className="absolute inset-0 size-full object-cover transition-[scale,translate] duration-900 ease-out-expo group-hover:scale-104 md:left-1/2 md:w-[max(100%,49vw)] md:max-w-none md:translate-x-(--focus)"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/35 via-45% to-transparent to-75%" />

      {/* Closed card, desktop */}
      <p
        aria-hidden
        className={cn(
          "heading absolute bottom-7 left-5 w-[min(11.25rem,12.5vw)] text-[min(var(--text-h3),2.1vw)] transition-opacity duration-500 max-md:hidden",
          open ? "opacity-0" : "opacity-100 delay-200",
        )}
      >
        {title}
      </p>
      {!open && (
        <button type="button" onClick={onOpen} className="absolute inset-0 z-10 max-md:hidden">
          <span className="sr-only">Show “{title}”</span>
        </button>
      )}

      {/* Details */}
      <div
        className={cn(
          "absolute inset-x-5 bottom-4.5 transition-[opacity,translate] duration-700 ease-out-expo md:inset-x-7 md:bottom-7.5 md:min-w-[calc(51vw-7rem)] tablet:inset-x-6 tablet:bottom-6",
          open ? "md:translate-y-0 md:opacity-100 md:delay-200" : "md:invisible md:translate-y-6 md:opacity-0",
        )}
      >
        <h3 className="max-w-60 text-feature leading-none text-balance md:max-w-116 tablet:max-w-70">{title}</h3>
        <p className="mt-2.5 md:hidden">{text}</p>
        <div className="mt-3 flex items-center gap-7 border-t border-paper/70 pt-3 md:mt-4.5 md:pt-5 md:text-body-lg">
          <p className="max-md:hidden">{text}</p>
          <p>{minutes} min</p>
          <Button variant="yellow" size="sm" onClick={onPlay} className="ml-auto">
            <RiPlayFill
              aria-hidden
              className="mr-1 -ml-1 size-5.5 transition-transform duration-500 ease-out-expo group-hover/button:scale-125"
            />
            Play
            <span className="sr-only"> “{title}”</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
