"use client";

import { RiGlobalLine } from "@remixicon/react";
import { useEffect, useState } from "react";
import HeroGlobe from "@/components/globe/HeroGlobe";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** The photo globe. Stays still while the page slides over it; "dive" flies into the globe. */
export default function HomeHero() {
  const [dived, setDived] = useState(false);

  // Leave the close-up with Escape, or by scrolling on
  useEffect(() => {
    if (!dived) return;
    const surface = () => setDived(false);
    const onKeyDown = (event) => event.key === "Escape" && surface();
    const onScroll = () => window.scrollY > window.innerHeight * 0.6 && surface();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dived]);

  // pointer-events-none: the globe behind the text stays draggable
  const layer = "pointer-events-none relative transition-[opacity,translate] duration-900 ease-out-expo";

  return (
    <section className="sticky top-[min(0px,calc(100svh-var(--hero-min)))] h-svh min-h-(--hero-min) overflow-hidden bg-green [--hero-min:40rem] beside:[--hero-min:22rem] md:beside:[--hero-min:36rem]">
      <HeroGlobe dived={dived} onDive={() => setDived(true)} className="absolute inset-0 size-full" />

      <div className="pointer-events-none relative container flex h-full flex-col justify-between pt-19 pb-17.5 sm:items-center sm:pt-30 sm:pb-20 beside:flex-row beside:py-0">
        <div className={cn(layer, "sm:stacked:text-center", dived && "-translate-x-10 opacity-0")} inert={dived}>
          <h1 className="max-w-80 sm:stacked:max-w-[12em] sm:stacked:text-balance" data-heading-effect>
            {siteConfig.tagline}
          </h1>
          <div className="mt-3.75 stacked:hidden" data-reveal>
            <Button variant="paper" star onClick={() => setDived(true)} className="pointer-events-auto">
              Dive into the globe
            </Button>
          </div>
        </div>

        <div
          className={cn(
            layer,
            "flex flex-col items-center md:beside:w-70 tablet:beside:w-56 stacked:text-center",
            dived && "opacity-0 beside:translate-x-10 stacked:translate-y-10",
          )}
          inert={dived}
        >
          <p
            className="max-w-80 beside:text-[1.125rem] beside:leading-6.75 sm:stacked:max-w-125 sm:stacked:text-lead"
            data-para-effect
          >
            Real people on real roads. Stories, guides and videos from 56 countries, by the makers of Peking Express.
          </p>
          <div className="mt-5.5 beside:hidden" data-reveal>
            <Button variant="paper" star onClick={() => setDived(true)} className="pointer-events-auto">
              Dive into the globe
            </Button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDived(false)}
        inert={!dived}
        className={cn(
          "group absolute bottom-10 left-gutter grid size-14 place-items-center rounded-full bg-ink text-yellow transition-[scale,opacity] duration-700 ease-out-expo hover:scale-110 md:bottom-12",
          dived ? "scale-100 opacity-100 delay-700" : "scale-50 opacity-0",
        )}
      >
        <RiGlobalLine
          aria-hidden
          className="size-6.5 transition-transform duration-1000 ease-out-expo group-hover:rotate-180"
        />
        <span className="sr-only">Back to the whole globe</span>
      </button>
    </section>
  );
}
