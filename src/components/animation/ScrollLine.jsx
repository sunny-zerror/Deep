"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";

/** How far down the screen the tip of the line runs, 0 = top, 1 = bottom */
const TIP = 0.72;
const SAMPLES = 160;

/** Each drawing shows on its own screens */
const FRAMES = { desktop: "max-md:hidden", tablet: "max-sm:hidden md:hidden", mobile: "sm:hidden" };

/**
 * How much of the path to show when the tip has reached depth `y`. Follows the lowest point the
 * line has got to, mixed with a steady pace so loops are drawn around instead of skipped over.
 */
function measure(path) {
  const total = path.getTotalLength();
  const depths = [];
  for (let i = 0, lowest = -Infinity; i <= SAMPLES; i++) {
    lowest = Math.max(lowest, path.getPointAtLength((total * i) / SAMPLES).y);
    depths.push(lowest);
  }
  const [first, last] = [depths[0], depths.at(-1)];

  const lengthAt = (y) => {
    if (y <= first) return 0;
    if (y >= last) return total;
    const i = depths.findIndex((depth) => depth >= y);
    const reached = i / SAMPLES;
    const steady = (y - first) / (last - first);
    return total * (reached * 0.55 + steady * 0.45);
  };

  return { total, lengthAt };
}

/**
 * A thick line behind a panel's content that draws itself while you scroll and goes back when you
 * scroll up. `line` comes from src/data/lines.js; the colour is the text colour. Without
 * JavaScript, or with reduced motion, the whole line just shows.
 */
export default function ScrollLine({ line, className }) {
  const scope = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const draw = (selector) => () => {
        const svg = scope.current.querySelector(selector);
        const path = svg.querySelector("path");
        const [, top, , height] = svg.getAttribute("viewBox").split(" ").map(Number);
        const { total, lengthAt } = measure(path);

        gsap.set(path, { strokeDasharray: `${total} ${total}`, strokeDashoffset: total });
        const drawTo = gsap.quickTo(path, "strokeDashoffset", { duration: 0.7, ease: "power3.out" });

        const update = () => {
          const rect = svg.getBoundingClientRect();
          if (!rect.height) return;
          drawTo(total - lengthAt(top + ((window.innerHeight * TIP - rect.top) / rect.height) * height));
        };
        ScrollTrigger.create({
          trigger: svg,
          start: "top bottom",
          end: "bottom top",
          onUpdate: update,
          onRefresh: update,
        });
        update();
      };

      mm.add("(prefers-reduced-motion: no-preference) and (width >= 64rem)", draw("[data-line=desktop]"));
      mm.add("(prefers-reduced-motion: no-preference) and (37.5rem <= width < 64rem)", draw("[data-line=tablet]"));
      mm.add("(prefers-reduced-motion: no-preference) and (width < 37.5rem)", draw("[data-line=mobile]"));
    },
    { scope },
  );

  return (
    <div ref={scope} aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0", className)}>
      {Object.entries(FRAMES).map(([frame, visibility]) => {
        const { box, width, d } = line[frame];
        return (
          <svg
            key={frame}
            data-line={frame}
            viewBox={box.join(" ")}
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
            strokeWidth={width}
            strokeLinecap="round"
            style={{ height: `${box[3] / 16}rem` }}
            className={cn("w-full", visibility)}
          >
            <path d={d} />
          </svg>
        );
      })}
    </div>
  );
}
