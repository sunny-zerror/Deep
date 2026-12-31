"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";

/*
 * The three travelers: layers from public/illustrations/travelers, placed on a 1280×700 canvas so
 * that arm, boot, hand, hat and sunglasses can move on their own. They gesture in a loop, and each
 * traveler does something bigger when you hover or tap them.
 */
const CANVAS = { width: 1280, height: 700 };

/** Layer name → [x, y, width, height] on the canvas, and the joint it turns around */
const LAYERS = {
  arm: { box: [13, 106, 174, 151], origin: "81.6% 72.2%" },
  boot: { box: [366, 498, 142, 192], origin: "32.4% 22.9%" },
  scout: { box: [106, 49, 415, 644] },
  cuff: { box: [459, 86, 62, 38] },
  hand: { box: [451, 36, 73, 116], origin: "58.9% 77.6%" },
  host: { box: [458, 8, 472, 685] },
  hat: { box: [560, 8, 106, 56], origin: "81.1% 85.7%" },
  friend: { box: [863, 53, 404, 640] },
  glasses: { box: [1040, 59, 56, 24], origin: "50% 50%" },
};

const percent = (value, total) => `${((value / total) * 100).toFixed(3)}%`;

function Layer({ name }) {
  const { box, origin } = LAYERS[name];
  const [x, y, width, height] = box;
  return (
    <Image
      src={`/illustrations/travelers/${name}.svg`}
      alt=""
      width={width}
      height={height}
      unoptimized
      loading="eager"
      draggable={false}
      data-part={name}
      className="absolute max-w-none"
      style={{
        left: percent(x, CANVAS.width),
        top: percent(y, CANVAS.height),
        width: percent(width, CANVAS.width),
        height: percent(height, CANVAS.height),
        transformOrigin: origin,
      }}
    />
  );
}

/** Two dots that blink; `delay` keeps the travelers from blinking together */
function Eyes({ at, delay }) {
  return (
    <svg viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`} className="pointer-events-none absolute inset-0 size-full">
      {at.map(([cx, cy]) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r="2.4"
          className="origin-center animate-blink fill-maroon transform-fill"
          style={{ animationDelay: delay }}
        />
      ))}
    </svg>
  );
}

/** One traveler: a group of layers and the area that reacts to the pointer */
function Traveler({ name, area, onGreet, children }) {
  return (
    <div data-traveler={name} className="pointer-events-none absolute inset-0">
      {children}
      <div
        className="pointer-events-auto absolute inset-y-0"
        style={{ left: area[0], width: area[1] }}
        onPointerEnter={() => onGreet(name)}
        onClick={() => onGreet(name)}
      />
    </div>
  );
}

export default function Travelers({ className }) {
  const scope = useRef(null);
  const loops = useRef({});
  const greeting = useRef({});

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const part = (name) => scope.current.querySelector(`[data-part=${name}]`);

        // They walk in one after another
        gsap.from("[data-traveler]", {
          xPercent: 12,
          opacity: 0,
          duration: 1.4,
          stagger: 0.14,
          ease: "expo.out",
          scrollTrigger: { trigger: scope.current, start: "top 85%", toggleActions: "play none none reverse" },
        });

        const still = { paused: true, repeat: -1, defaults: { ease: "sine.inOut" } };
        loops.current = {
          scout: gsap
            .timeline(still)
            .to(part("arm"), { rotation: -6, duration: 1.3 })
            .to(part("arm"), { rotation: 2, duration: 1.1 })
            .to(part("arm"), { rotation: 0, duration: 0.9 })
            .to(part("boot"), { rotation: -9, duration: 0.35, repeat: 3, yoyo: true }, 0.4),
          host: gsap
            .timeline({ ...still, repeatDelay: 1.6 })
            .to(part("hand"), { rotation: 14, duration: 0.3 })
            .to(part("hand"), { rotation: -9, duration: 0.36, repeat: 3, yoyo: true })
            .to(part("hand"), { rotation: 0, duration: 0.4 }),
        };

        // The loops only run while the travelers are on screen
        const observer = new IntersectionObserver(([entry]) => {
          Object.entries(loops.current).forEach(
            ([name, loop]) => !greeting.current[name] && loop.paused(!entry.isIntersecting),
          );
        });
        observer.observe(scope.current);

        return () => {
          observer.disconnect();
          loops.current = {};
        };
      });
    },
    { scope },
  );

  /** The bigger gesture, then back to where the loop was */
  const greet = (name) => {
    if (greeting.current[name] || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    greeting.current[name] = true;

    const part = (layer) => scope.current.querySelector(`[data-part=${layer}]`);
    const angle = (layer) => gsap.getProperty(part(layer), "rotation");
    const loop = loops.current[name];
    loop?.pause();

    const timeline = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        greeting.current[name] = false;
        loop?.play();
      },
    });

    if (name === "scout") {
      const [arm, boot] = [angle("arm"), angle("boot")];
      timeline
        .to(part("arm"), { rotation: -14, duration: 0.35, ease: "back.out(2)" })
        .to(part("boot"), { rotation: -15, duration: 0.25, repeat: 3, yoyo: true }, 0)
        .to(part("arm"), { rotation: arm, duration: 0.5 }, 1)
        .to(part("boot"), { rotation: boot, duration: 0.3 }, 1.05);
    }
    if (name === "host") {
      const hand = angle("hand");
      timeline
        .to(part("hat"), { yPercent: -28, rotation: -13, duration: 0.45, ease: "back.out(2)" })
        .to(part("hand"), { rotation: 18, duration: 0.18, repeat: 5, yoyo: true }, 0)
        .to(part("hat"), { yPercent: 0, rotation: 0, duration: 0.5, ease: "bounce.out" }, 1.1)
        .to(part("hand"), { rotation: hand, duration: 0.3 }, 1.1);
    }
    if (name === "friend") {
      timeline
        .to(part("glasses"), { xPercent: -11, yPercent: 108, duration: 0.45, ease: "back.out(1.6)" })
        .to(part("glasses"), { xPercent: 0, yPercent: 0, duration: 0.5 }, "+=1.6");
    }
  };

  return (
    <div
      ref={scope}
      role="img"
      aria-label="Three travelers on their way: one points ahead with a map in hand, one waves, one holds a coffee"
      className={cn("relative aspect-1280/700", className)}
    >
      <Traveler name="scout" area={["1%", "35%"]} onGreet={greet}>
        <Layer name="arm" />
        <Layer name="boot" />
        <Layer name="scout" />
        <Eyes
          at={[
            [210.9, 120.3],
            [231.5, 121.6],
          ]}
          delay="0s"
        />
      </Traveler>

      <Traveler name="host" area={["36%", "32%"]} onGreet={greet}>
        <Layer name="cuff" />
        <Layer name="hand" />
        <Layer name="host" />
        <Layer name="hat" />
        <Eyes
          at={[
            [582.9, 69.6],
            [603.9, 70.3],
          ]}
          delay="1.7s"
        />
      </Traveler>

      <Traveler name="friend" area={["68%", "32%"]} onGreet={greet}>
        <Layer name="friend" />
        <Eyes
          at={[
            [1052, 98],
            [1073.2, 100.2],
          ]}
          delay="3.1s"
        />
        <Layer name="glasses" />
        <svg
          viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="absolute inset-0 size-full stroke-paper"
        >
          {[1066, 1077].map((x, i) => (
            <path
              key={x}
              d={`M${x} 188c-6-6 6-11 0-17s6-11 0-17`}
              className="animate-steam transform-fill"
              style={{ animationDelay: `${i * 1.3}s` }}
            />
          ))}
        </svg>
      </Traveler>
    </div>
  );
}
