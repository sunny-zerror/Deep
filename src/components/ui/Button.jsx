import StarIcon from "@/components/icons/StarIcon";
import NavLink from "@/components/ui/NavLink";
import { cn } from "@/utils/cn";

const VARIANTS = {
  ink: "bg-ink text-paper",
  paper: "bg-paper text-ink",
  yellow: "bg-yellow text-ink",
};

const SIZES = {
  md: "h-11 px-5 tablet:h-12 tablet:px-6",
  sm: "h-10 px-4 md:h-12 md:px-4.5 tablet:h-11 tablet:px-5",
};

/**
 * The pill button. With `star`, the brand star follows the label and turns on hover.
 *   <Button href="/our-vision" star>Read our vision</Button>   link
 *   <Button variant="paper" onClick={…}>Dive</Button>          button
 */
export default function Button({ href, variant = "ink", size = "md", star = false, className, children, ...props }) {
  const classes = cn(
    "group/button inline-flex items-center justify-center rounded-full text-cta whitespace-nowrap transition-transform duration-500 ease-out-expo hover:scale-[1.04] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 md:h-13 md:px-6.5",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  const content = (
    <>
      {children}
      {star && (
        <StarIcon className="ml-4 size-3.25 text-yellow transition-transform duration-700 ease-out-expo group-hover/button:scale-125 group-hover/button:rotate-180" />
      )}
    </>
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...props}>
        {content}
      </button>
    );
  }

  return (
    <NavLink href={href} className={classes} {...props}>
      {content}
    </NavLink>
  );
}
