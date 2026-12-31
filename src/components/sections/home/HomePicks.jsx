"use client";

import CreatorCard from "@/components/cards/CreatorCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { links } from "@/config/site";
import { creators } from "@/data/creators";
import useMarquee from "@/hooks/useMarquee";

/** Sets of creators in the row, enough to fill the widest screens. Only the first is read out. */
const COPIES = 3;

export default function HomePicks() {
  const { frameRef, trackRef, handlers } = useMarquee({ copies: COPIES });

  return (
    <section className="pt-16 pb-22 md:pt-17.25 md:pb-51 tablet:pt-20 tablet:pb-32">
      <div className="container">
        <SectionHeading
          id="travel-picks"
          title="Travel Picks"
          text="Videos by travel creators we like, with a link to their own channels."
          link={{ label: "All videos", href: links.videos }}
        />
      </div>

      <div data-reveal className="mt-8.5 md:mt-16 tablet:mt-11">
        <div
          ref={frameRef}
          {...handlers}
          className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
        >
          <ul ref={trackRef} className="flex w-max">
            {Array.from({ length: COPIES }, (_, copy) =>
              creators.map((creator) => (
                <li key={`${creator.name}-${copy}`} aria-hidden={copy > 0} className="pr-5">
                  <CreatorCard creator={creator} tabIndex={copy > 0 ? -1 : undefined} />
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
