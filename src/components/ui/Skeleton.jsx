import StarIcon from "@/components/icons/StarIcon";
import { cn } from "@/utils/cn";

const TONES = {
  cream: "bg-cream-deep text-paper",
  green: "bg-green-deep text-yellow",
};

/**
 * What fills a frame while its photo or film loads: the brand star turning, light passing over.
 * The frame needs `relative overflow-hidden`. `still` stops the motion.
 */
export default function Skeleton({ tone = "cream", still = false }) {
  return (
    <span
      aria-hidden
      data-skeleton
      className={cn(
        "pointer-events-none absolute inset-0 grid place-items-center overflow-hidden noscript:hidden",
        TONES[tone],
        !still &&
          "after:absolute after:inset-0 after:-translate-x-full after:animate-sweep after:bg-linear-to-r after:from-transparent after:via-paper/40 after:to-transparent",
      )}
    >
      <StarIcon className={cn("size-[min(2.5rem,26%)]", !still && "animate-twirl")} />
    </span>
  );
}
