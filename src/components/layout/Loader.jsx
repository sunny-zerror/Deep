"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlaneShape } from "@/components/illustrations/PaperPlane";
import { loaderLine } from "@/data/lines";
import { logoShape } from "@/data/logo";
import { animationEnd } from "@/lib/loader";
import { createRoute } from "@/lib/loaderRoute";
import { cn } from "@/utils/cn";

/** How long the line takes, in seconds */
const DRAW = 1.2;

const ROUTES = Object.entries(loaderLine).map(([screen, line]) => ({
  screen,
  name: `loader-${screen}`,
  ...createRoute(`loader-${screen}`, line),
}));
const KEYFRAMES = ROUTES.map((route) => route.css).join("");

const units = (value) => `calc(${value} * var(--u))`;
const draw = (name) => ({ animation: `${name} ${DRAW}s linear both` });

/** A round or square area around the middle of the screen */
const around = (radius) => ({
  left: units(-radius),
  top: units(-radius),
  width: units(2 * radius),
  height: units(2 * radius),
});

/** One of the line's two curves, uncovered by a window that follows its tip */
function Curve({ name, reach, width, drawing: { d, box } }) {
  const [x, y, w, h] = box;
  return (
    <div
      className="absolute overflow-hidden"
      style={{ ...around(reach), width: units(reach), transformOrigin: "100% 50%", ...draw(name) }}
    >
      <div className="absolute top-1/2 left-full origin-top-left" style={draw(`${name}-still`)}>
        <svg
          viewBox={box.join(" ")}
          className="absolute max-w-none fill-none stroke-green"
          style={{ left: units(x), top: units(y), width: units(w), height: units(h) }}
        >
          <path d={d} strokeWidth={width} />
        </svg>
      </div>
    </div>
  );
}

/** Half of the ring, turning out from behind the middle. A pixel of overlap hides the seam. */
function HalfRing({ side, name, radius, width }) {
  const outer = radius + width / 2;
  const right = side === "right";
  return (
    <div
      className="absolute overflow-hidden"
      style={{ ...around(outer), left: right ? "-1px" : units(-outer), width: `calc(${outer} * var(--u) + 1px)` }}
    >
      <svg
        viewBox={`${-outer} ${-outer} ${2 * outer} ${2 * outer}`}
        className="absolute top-0 max-w-none fill-none stroke-green"
        style={{
          ...around(outer),
          top: 0,
          left: right ? `calc(${-outer} * var(--u) + 1px)` : 0,
          ...draw(name),
        }}
      >
        {/* The short extra bit reaches back under the piece before it */}
        <path
          d={
            right
              ? `M-2 ${radius}H0A${radius} ${radius} 0 0 0 0 ${-radius}`
              : `M2 ${-radius}H0A${radius} ${radius} 0 0 0 0 ${radius}`
          }
          strokeWidth={width}
        />
      </svg>
    </div>
  );
}

function Route({ screen, name, unit, width, radius, cover, reach, enter, leave }) {
  return (
    <div
      className={cn(
        "absolute top-1/2 left-1/2",
        screen === "desktop" ? "hidden md:block beside:block" : "md:hidden beside:hidden",
      )}
      style={{ "--u": unit }}
    >
      <Curve name={`${name}-enter`} reach={reach} width={width} drawing={enter} />
      <HalfRing side="right" name={`${name}-right`} radius={radius} width={width} />
      <HalfRing side="left" name={`${name}-left`} radius={radius} width={width} />
      <Curve name={`${name}-leave`} reach={reach} width={width} drawing={leave} />

      {/* The plane, on the round end of the line */}
      <div className="absolute origin-top-left" style={draw(`${name}-plane`)}>
        <svg viewBox="-80 -80 160 160" className="absolute max-w-none" style={around(width)}>
          <circle r="40" className="fill-green" />
          {/* Turned to point ahead, its middle on the tip */}
          <g transform="rotate(24) translate(-62 -40)">
            <PlaneShape />
          </g>
        </svg>
      </div>

      {/* The ring swells: a disc of its size grows, and the hole in it closes */}
      <div
        className="absolute animate-loader-swell rounded-full bg-green"
        style={{ ...around(cover), transform: "scale(0)", "--ring": (radius + width / 2) / cover }}
      />
      <div
        className="absolute animate-loader-close rounded-full bg-cream"
        style={{ ...around(radius - width / 2), transform: "scale(0)" }}
      />
    </div>
  );
}

const LOGO = { width: 869, height: 464 };

/** A part of the logo, placed by its position in the drawing: [x, y, width, height] */
const place = ([x, y, width, height]) => ({
  left: `${(x / LOGO.width) * 100}%`,
  top: `${(y / LOGO.height) * 100}%`,
  width: `${(width / LOGO.width) * 100}%`,
  height: `${(height / LOGO.height) * 100}%`,
});

/** The logo's frame as four bars that grow one after another, clockwise from the top left */
const BARS = [
  { box: [0, 0.5, 869, 31], className: "origin-left animate-loader-bar-x", delay: 0.1, duration: 0.28 },
  { box: [838, 0.5, 31, 340], className: "origin-top animate-loader-bar-y", delay: 0.38, duration: 0.11 },
  { box: [0, 309.5, 869, 31], className: "origin-right animate-loader-bar-x", delay: 0.49, duration: 0.28 },
  { box: [0, 0.5, 31, 340], className: "origin-bottom animate-loader-bar-y", delay: 0.77, duration: 0.11 },
];

/** Letters rising out of a mask, one after another. `mask` is the visible area: [x, y, width, height] */
function Letters({ paths, mask, delay, step }) {
  return (
    <div className="absolute overflow-hidden" style={place(mask)}>
      {paths.map((d, i) => (
        <svg
          key={i}
          viewBox={mask.join(" ")}
          className="absolute inset-0 size-full animate-loader-letter"
          style={{ animationDelay: `${(delay + i * step).toFixed(2)}s` }}
        >
          <path d={d} transform={`scale(${logoShape.letterScale})`} />
        </svg>
      ))}
    </div>
  );
}

/**
 * The opening of the homepage, 2 seconds: a line runs around the logo with the paper plane ahead
 * of it, swells into the green of the hero, and the logo flies to its place in the header. The motion
 * and its timing are CSS (globals.css, "The loader"). Plays each time the homepage is loaded, not
 * when a link leads back to it; then it removes itself.
 */
export default function Loader() {
  const pathname = usePathname();
  const [playing, setPlaying] = useState(pathname === "/");
  const logo = useRef(null);

  // The page holds still until the logo has landed
  useEffect(() => {
    if (!playing) return;
    let cancelled = false;
    window.lenis?.stop();
    animationEnd(logo.current).then(() => !cancelled && setPlaying(false));
    return () => {
      cancelled = true;
      window.lenis?.start();
    };
  }, [playing]);

  if (!playing) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: KEYFRAMES }} />
      <div data-loader="sheet" aria-hidden className="fixed inset-0 z-40 animate-loader-sheet overflow-hidden bg-cream">
        {ROUTES.map((route) => (
          <Route key={route.name} {...route} />
        ))}
      </div>

      {/* Laid out like the header (Header.jsx), so the logo lands exactly on the header's own */}
      <div
        data-loader="logo"
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-3 z-60 px-gutter [--loader-landed:0.24] [--loader-slot:2rem] sm:top-4.5 sm:[--loader-landed:0.1875] sm:[--loader-slot:2.75rem] tablet:beside:[--loader-landed:0.3]"
      >
        <div className="mx-auto h-10 max-w-220 pr-1.25 pl-4 sm:h-13 sm:pr-1.75 sm:pl-5.5">
          <div className="relative h-full">
            <div
              ref={logo}
              className="absolute top-1/2 left-1/2 aspect-869/464 w-50 max-w-none animate-loader-logo sm:w-80 tablet:beside:w-50"
            >
              {BARS.map(({ box, className, delay, duration }) => (
                <div
                  key={className}
                  className={cn("absolute bg-ink", className)}
                  style={{ ...place(box), animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
                />
              ))}
              <Letters paths={logoShape.name} mask={[31, 32, 807, 277]} delay={0.25} step={0.06} />
              <Letters paths={logoShape.subtitle} mask={[0, 356, 869, 108]} delay={0.45} step={0.03} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
