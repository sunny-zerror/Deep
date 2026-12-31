import { cn } from "@/utils/cn";

/** Two joined pills: blue category + reading time */
export default function Tags({ category, minutes, className, timeClassName = "bg-paper" }) {
  return (
    <p className={cn("flex text-ui", className)}>
      <span className="flex h-7.5 items-center rounded-full bg-blue pr-6 pl-3">{category}</span>
      <span className={cn("-ml-4 flex h-7.5 items-center rounded-full px-3.5", timeClassName)}>{minutes} min read</span>
    </p>
  );
}
