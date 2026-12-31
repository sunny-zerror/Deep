import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Pixels a pointer may move and still count as a click */
const CLICK = 6;

/**
 * An endless row: glides by itself, pauses under the mouse, and can be dragged or flicked.
 * The track must hold `copies` identical sets of items after each other.
 *   const { frameRef, trackRef, handlers } = useMarquee({ copies: 3 });
 *   <div ref={frameRef} {...handlers}><ul ref={trackRef}>…</ul></div>
 * `speed` is in rem per second; with reduced motion the row only moves when dragged.
 */
export default function useMarquee({ copies, speed = 2.2 }) {
  const frameRef = useRef(null);
  const trackRef = useRef(null);
  const motion = useRef({ x: 0, velocity: 0, paused: false, pointer: null, dragged: 0 });

  useGSAP(
    () => {
      const track = trackRef.current;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let setWidth = 1;
      let pace = 0;

      const measure = () => {
        setWidth = track.scrollWidth / copies;
        pace = still ? 0 : speed * parseFloat(getComputedStyle(document.documentElement).fontSize);
      };
      const resizer = new ResizeObserver(measure);
      resizer.observe(track);
      measure();

      const place = gsap.quickSetter(track, "x", "px");
      let current = 0; // eases between gliding and paused

      const tick = (_time, delta) => {
        const state = motion.current;
        const dt = Math.min(delta, 50) / 1000;
        current += ((state.paused || state.pointer ? 0 : pace) - current) * Math.min(1, dt * 5);
        if (!state.pointer) state.velocity *= Math.exp(-3 * dt);
        state.x -= current * dt;
        if (!state.pointer) state.x += state.velocity * dt;
        state.x = gsap.utils.wrap(-setWidth, 0, state.x);
        place(state.x);
      };

      const observer = new IntersectionObserver(([entry]) => {
        gsap.ticker.remove(tick);
        if (entry.isIntersecting) gsap.ticker.add(tick);
      });
      observer.observe(frameRef.current);

      return () => {
        gsap.ticker.remove(tick);
        observer.disconnect();
        resizer.disconnect();
      };
    },
    { scope: frameRef },
  );

  const handlers = {
    onPointerEnter: (event) => {
      if (event.pointerType === "mouse") motion.current.paused = true;
    },
    onPointerLeave: () => {
      motion.current.paused = false;
      motion.current.pointer = null;
    },
    onPointerDown: (event) => {
      Object.assign(motion.current, {
        pointer: { x: event.clientX, time: event.timeStamp },
        velocity: 0,
        dragged: 0,
      });
    },
    onPointerMove: (event) => {
      const state = motion.current;
      if (!state.pointer) return;
      const dx = event.clientX - state.pointer.x;
      const seconds = Math.max((event.timeStamp - state.pointer.time) / 1000, 0.008);
      state.x += dx;
      state.velocity = dx / seconds;
      state.dragged += Math.abs(dx);
      state.pointer = { x: event.clientX, time: event.timeStamp };
      // Capture only once it's a drag, or a plain click would never reach the link
      if (state.dragged > CLICK) event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerUp: () => (motion.current.pointer = null),
    onPointerCancel: () => (motion.current.pointer = null),
    onDragStart: (event) => event.preventDefault(),
    onClickCapture: (event) => {
      if (motion.current.dragged > CLICK) event.preventDefault();
    },
    // Keyboard: bring the focused item into view and hold still
    onFocus: (event) => {
      const state = motion.current;
      if (state.pointer) return;
      frameRef.current.scrollLeft = 0;
      state.paused = true;
      state.velocity = 0;
      state.x = -event.target.closest("li").offsetLeft + frameRef.current.clientWidth * 0.1;
    },
    onBlur: () => (motion.current.paused = false),
  };

  return { frameRef, trackRef, handlers };
}
