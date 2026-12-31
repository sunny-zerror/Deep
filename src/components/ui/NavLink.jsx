"use client";

import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { isExternal } from "@/utils/url";

/**
 * Every link on the site goes through here (Button and TextLink use it too):
 *   "/countries"          another page, with a page transition
 *   "#vodcast", "/#vodcast"  glides there with Lenis when the section is on the current page
 *   "https://…", "mailto:…"  a plain <a>; web addresses open in a new tab
 */
export default function NavLink({ href, onClick, ...props }) {
  const pathname = usePathname();

  if (isExternal(href)) {
    const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return <a href={href} onClick={onClick} {...newTab} {...props} />;
  }

  const [path, hash] = href.split("#");
  const samePage = hash !== undefined && (path === "" || path === pathname);

  // prefetch off: most inner pages aren't built yet. Remove it once they are.
  if (!samePage) return <Link href={href} onClick={onClick} prefetch={false} {...props} />;

  const handleClick = (event) => {
    onClick?.(event);
    const target = document.getElementById(hash);
    if (!target) return;

    event.preventDefault();
    // force: also runs while the mobile menu has Lenis stopped
    if (window.lenis) window.lenis.scrollTo(target, { force: true });
    else target.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${hash}`);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
