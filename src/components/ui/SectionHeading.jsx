import TextLink from "@/components/ui/TextLink";
import { cn } from "@/utils/cn";

/**
 * Big uppercase title, one line of text and an "All …" link.
 *   <SectionHeading title="Vodcast" text="…" link={{ label: "All episodes", href: "/vodcast" }} />
 * `children` sit between the text and the link (the search bar in Utility).
 */
export default function SectionHeading({ id, title, text, link, align = "center", className, children }) {
  return (
    <div
      id={id}
      className={cn("flex flex-col", align === "center" ? "items-center text-center" : "items-start", className)}
    >
      <h2 data-heading-effect>{title}</h2>
      <p
        className="mt-2.5 max-w-150 text-lead md:mt-5.25 md:max-w-200 tablet:mt-4 tablet:text-balance"
        data-para-effect
      >
        {text}
      </p>
      {children}
      {link && (
        <div className="mt-5 md:mt-6.5" data-reveal="fade">
          <TextLink href={link.href}>{link.label}</TextLink>
        </div>
      )}
    </div>
  );
}
