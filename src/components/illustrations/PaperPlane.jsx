"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/utils/cn";

/** The drawing itself, 118×84, for use inside an <svg>. Also flies ahead of the loader's line. */
export function PlaneShape() {
  return (
    <g strokeWidth="4.5" strokeLinejoin="round" className="stroke-maroon">
      <path d="M5 35.4 112.4 7.6 49.2 53.1Z" className="fill-paper" />
      <path d="M112.4 7.6 60 65.2 72.5 81.5Z" className="fill-paper" />
      <path d="M112.4 7.6 49.2 53.1 45 77.5 60 65.2Z" className="fill-yellow" />
    </g>
  );
}

/** The newsletter's paper plane: flies in, hovers in place, and does a loop when you touch it */
export default function PaperPlane({ className }) {
  const scope = useRef(null);
  const flying = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { duration: 1.5 },
            scrollTrigger: { trigger: scope.current, start: "top 80%", toggleActions: "play none none reverse" },
          })
          .from(scope.current, { x: () => -window.innerWidth * 0.4, ease: "power2.out" })
          .from(scope.current, { y: () => window.innerHeight * 0.22, ease: "power3.out" }, 0)
          .from(scope.current, { rotation: -28, ease: "back.out(1.4)" }, 0);
      });
    },
    { scope },
  );

  const loop = () => {
    if (flying.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flying.current = true;
    const size = scope.current.offsetWidth;
    const plane = scope.current.firstElementChild;
    // The child moves, so this never fights with the entrance on the wrapper
    gsap
      .timeline({ onComplete: () => (flying.current = false) })
      .to(plane, {
        keyframes: {
          x: [0, size * 0.75, size * 0.85, size * 0.1, 0],
          y: [0, -size * 0.25, -size * 1.05, -size * 0.85, 0],
          rotation: [0, -60, -165, -290, -360],
          easeEach: "none",
        },
        duration: 1.5,
        ease: "power1.inOut",
      })
      .set(plane, { rotation: 0 });
  };

  return (
    <div ref={scope} aria-hidden className={cn("w-27.75", className)} onPointerEnter={loop} onClick={loop}>
      <div>
        <svg viewBox="0 0 118 84" className="w-full animate-float overflow-visible">
          <PlaneShape />
        </svg>
      </div>
    </div>
  );
}
