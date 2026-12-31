"use client";

import { useEffect } from "react";
import NavLink from "@/components/ui/NavLink";
import { navigation } from "@/config/site";
import { cn } from "@/utils/cn";

/** The white panel that drops out of the header pill on phones and tablets; holds the page still while open */
export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    window.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div className="md:hidden">
      {/* Tap anywhere outside to close */}
      <div aria-hidden onClick={onClose} className={cn("fixed inset-0 -z-10", open && "pointer-events-auto")} />

      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={cn(
          "pointer-events-auto mx-auto mt-2 max-h-[calc(100svh-5rem)] max-w-220 origin-top overflow-y-auto rounded-episode bg-paper px-6 py-3 transition-[opacity,scale,visibility] duration-500 ease-out-expo tablet:px-8 tablet:py-5",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <ul className="tablet:columns-2">
          {[...navigation.left, ...navigation.right].map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              className={cn(
                "transition-[opacity,translate] duration-500 ease-out-expo",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
            >
              <NavLink href={item.href} onClick={onClose} className="heading flex h-12 items-center text-h5">
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
