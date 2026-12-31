"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Photos below the first screen are lazy, so they never slow down the opening. Once the page has
 * loaded, this fetches the rest ahead of the visitor's scrolling — unless
 * they've asked their browser to save data.
 */
export default function EagerPhotos() {
  const pathname = usePathname();

  useEffect(() => {
    if (navigator.connection?.saveData) return;
    let timer;
    const fetchRest = () => {
      timer = window.setTimeout(() => {
        document.querySelectorAll("img[loading=lazy]").forEach((image) => (image.loading = "eager"));
      }, 300);
    };

    if (document.readyState === "complete") fetchRest();
    else window.addEventListener("load", fetchRest, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", fetchRest);
    };
  }, [pathname]);

  return null;
}
