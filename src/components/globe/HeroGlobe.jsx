"use client";

import { useEffect, useRef } from "react";
import { globeClips, globePhotos } from "@/data/globe";
import { pageUncovered } from "@/lib/loader";
import { cn } from "@/utils/cn";

/** Pixels a pointer may move and still count as a tap */
const TAP = 6;

/**
 * The canvas behind the hero. three.js loads after the page is readable, runs only while the hero
 * is on screen, and holds still for visitors who prefer reduced motion.
 *   dived   true: the close-up. false: the whole globe.
 *   onDive  called when the globe itself is tapped
 */
export default function HeroGlobe({ dived, onDive, className }) {
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const divedRef = useRef(dived);

  useEffect(() => {
    const canvas = canvasRef.current;
    let globe;
    let cancelled = false;
    const cleanups = [];

    import("@/components/globe/createGlobe").then(({ createGlobe }) => {
      if (cancelled) return;
      try {
        globe = createGlobe(canvas, {
          photos: globePhotos,
          clips: globeClips,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
      } catch {
        return; // no WebGL: the hero works without the globe
      }
      globeRef.current = globe;
      globe.open(pageUncovered());
      if (divedRef.current) globe.dive();

      const resizer = new ResizeObserver(() => globe.resize());
      resizer.observe(canvas);

      // The hero is sticky, so it's "on screen" all the way down: stop once the page covers it
      const update = () => globe.setRunning(window.scrollY < canvas.clientHeight && !document.hidden);
      update();
      window.addEventListener("scroll", update, { passive: true });
      document.addEventListener("visibilitychange", update);

      cleanups.push(() => {
        resizer.disconnect();
        window.removeEventListener("scroll", update);
        document.removeEventListener("visibilitychange", update);
        globe.destroy();
        globeRef.current = null;
      });
    });

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  useEffect(() => {
    divedRef.current = dived;
    if (dived) globeRef.current?.dive();
    else globeRef.current?.surface();
  }, [dived]);

  // Dragging. touch-action: pan-y leaves vertical swipes to the page.
  const pointer = useRef(null);

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { x: event.clientX, y: event.clientY, time: event.timeStamp, moved: 0 };
  };

  const onPointerMove = (event) => {
    const last = pointer.current;
    if (!last) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    globeRef.current?.drag(dx, dy, (event.timeStamp - last.time) / 1000);
    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      moved: last.moved + Math.abs(dx) + Math.abs(dy),
    };
  };

  const onPointerUp = () => {
    if (pointer.current && pointer.current.moved < TAP && !dived) onDive();
    pointer.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (pointer.current = null)}
      className={cn("cursor-grab touch-pan-y active:cursor-grabbing", className)}
    />
  );
}
