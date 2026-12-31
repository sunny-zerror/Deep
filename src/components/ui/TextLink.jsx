import NavLink from "@/components/ui/NavLink";
import { cn } from "@/utils/cn";

/** Underlined text link; the line redraws itself on hover */
export default function TextLink({ className, ...props }) {
  return <NavLink className={cn("inline-block link-line text-link", className)} {...props} />;
}
