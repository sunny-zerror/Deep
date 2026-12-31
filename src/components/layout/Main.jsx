"use client";

import { useEffect, useRef } from "react";

/**
 * The page content. Once its end reaches the bottom of the screen it stays put, so the footer
 * slides over it. CSS can't express "stick at my own bottom edge", hence the measured height.
 */
export default function Main({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const main = ref.current;
    const observer = new ResizeObserver(() => {
      main.style.top = `calc(100svh - ${main.offsetHeight}px)`;
    });
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  return (
    <main id="main" ref={ref} className="sticky">
      {children}
    </main>
  );
}
