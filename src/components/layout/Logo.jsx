import Image from "next/image";
import NavLink from "@/components/ui/NavLink";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** The brand logo (public/logo.svg), linking home. Set its width with `className`. */
export default function Logo({ className, onClick }) {
  return (
    <NavLink href="/" onClick={onClick} className={cn("block shrink-0", className)}>
      <Image
        src={siteConfig.logo}
        alt={siteConfig.name}
        width={869}
        height={464}
        className="h-auto w-full"
        unoptimized
      />
    </NavLink>
  );
}
