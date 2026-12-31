"use client";

import { RiCloseLine } from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import Skeleton from "@/components/ui/Skeleton";

/** The film, with a skeleton until it can play */
function Film({ episode }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden">
      <video
        src={episode.video}
        controls
        autoPlay
        playsInline
        onLoadedData={() => setLoaded(true)}
        className="aspect-1072/478 w-full bg-ink object-cover"
      />
      {!loaded && <Skeleton tone="green" />}
    </div>
  );
}

/** The episode in a dialog over the page. Open while `episode` is set. */
export default function EpisodePlayer({ episode, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!episode) return;
    const dialog = ref.current;
    dialog.showModal();
    window.lenis?.stop();
    return () => {
      dialog.close();
      window.lenis?.start();
    };
  }, [episode]);

  return (
    <dialog
      ref={ref}
      aria-label={episode?.title}
      onCancel={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto w-[min(72rem,calc(100vw-2.5rem))] max-w-none overflow-hidden rounded-episode bg-ink text-paper transition-[opacity,scale] duration-700 ease-out-expo backdrop:bg-green/95 open:scale-100 open:opacity-100 starting:open:scale-90 starting:open:opacity-0"
    >
      {episode && (
        <>
          <Film key={episode.slug} episode={episode} />
          <div className="flex items-end justify-between gap-6 p-5 md:p-7">
            <div>
              <h2 className="text-h3 leading-tight normal-case">{episode.title}</h2>
              <p className="mt-1.5 text-body-lg">
                {episode.text} · {episode.minutes} min
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow text-ink transition-transform duration-500 ease-out-expo hover:rotate-90"
            >
              <RiCloseLine aria-hidden className="size-6" />
              <span className="sr-only">Close</span>
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
