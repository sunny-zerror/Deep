"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import StarIcon from "@/components/icons/StarIcon";
import Logo from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLink from "@/components/ui/NavLink";
import { links, navigation } from "@/config/site";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/url";

function MenuList({ items, pathname, className }) {
  return (
    <ul className={cn("flex items-center gap-6.5 max-md:hidden", className)}>
      {items.map((item) => (
        <li key={item.href}>
          <NavLink
            href={item.href}
            aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
            className="link-line text-ui text-maroon"
            style={{ backgroundSize: "0 0.125rem" }}
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

/** The white pill that floats over every page */
export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-gutter md:top-4.5">
      <nav
        aria-label="Main"
        className="pointer-events-auto relative mx-auto grid h-10 max-w-220 grid-cols-[1fr_auto_1fr] items-center rounded-full bg-paper pr-1.25 pl-4 shadow-lg shadow-ink/5 md:h-13 md:pr-1.75 md:pl-5.5"
      >
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-ml-2 grid size-10 place-content-center gap-1 md:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          {["translate-y-1.5 rotate-45", "scale-x-0 opacity-0", "-translate-y-1.5 -rotate-45"].map((opened) => (
            <span
              key={opened}
              className={cn(
                "h-0.5 w-4.5 rounded-full bg-ink transition-[transform,opacity] duration-500 ease-out-expo",
                menuOpen && opened,
              )}
            />
          ))}
        </button>

        <MenuList items={navigation.left} pathname={pathname} />
        <Logo onClick={closeMenu} className="w-12 md:w-15" />

        <div className="flex items-center justify-end gap-5.5">
          <MenuList items={navigation.right} pathname={pathname} />
          <NavLink
            href={links.shop}
            className="group/shop flex h-7.5 items-center gap-2.5 rounded-full bg-lime px-3 text-ui font-semibold text-paper transition-transform duration-500 ease-out-expo hover:scale-105 md:h-9.5 md:px-4.5"
          >
            Shop
            <StarIcon className="size-2.75 transition-transform duration-700 ease-out-expo group-hover/shop:scale-125 group-hover/shop:rotate-180" />
          </NavLink>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
