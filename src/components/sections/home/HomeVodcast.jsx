"use client";

import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { useState } from "react";
import EpisodeCard from "@/components/cards/EpisodeCard";
import EpisodePlayer from "@/components/cards/EpisodePlayer";
import SectionHeading from "@/components/ui/SectionHeading";
import { links } from "@/config/site";
import { episodes } from "@/data/episodes";

const FEATURED = Math.max(
  0,
  episodes.findIndex((episode) => episode.featured),
);

/** On phones and tablets the row starts at the featured episode; the ones before it move to the end */
const mobileOrder = (index) => (index < FEATURED ? "max-md:order-last" : "");

export default function HomeVodcast() {
  const [open, setOpen] = useState(FEATURED);
  const [playing, setPlaying] = useState(null);

  const arrows = [
    { label: "Previous episode", Icon: RiArrowLeftLine, target: open - 1 },
    { label: "Next episode", Icon: RiArrowRightLine, target: open + 1 },
  ];

  return (
    <section className="pt-26 md:pt-22.5 tablet:pt-20">
      <div className="relative container">
        <SectionHeading
          id="vodcast"
          title="Vodcast"
          text="Filmed conversations with travelers and creators. Pull up a chair."
          link={{ label: "All episodes", href: links.episodes }}
        />
        <div className="absolute right-4 bottom-0 flex gap-3 max-md:hidden">
          {arrows.map(({ label, Icon, target }) => (
            <button
              key={label}
              type="button"
              onClick={() => setOpen(target)}
              disabled={!episodes[target]}
              className="grid size-10 place-items-center rounded-full transition-[opacity,scale] duration-300 hover:scale-120 disabled:pointer-events-none disabled:opacity-35"
            >
              <Icon aria-hidden className="size-6.5" />
              <span className="sr-only">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="mt-8.5 no-scrollbar flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter md:mt-18 md:gap-4 md:overflow-visible md:px-4 tablet:mt-10 tablet:gap-5"
        data-reveal="stagger"
      >
        {episodes.map((episode, index) => (
          <EpisodeCard
            key={episode.slug}
            episode={episode}
            open={index === open}
            onOpen={() => setOpen(index)}
            onPlay={() => setPlaying(episode)}
            className={mobileOrder(index)}
          />
        ))}
      </div>

      <EpisodePlayer episode={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
