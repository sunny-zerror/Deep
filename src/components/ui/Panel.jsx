import ScrollLine from "@/components/animation/ScrollLine";
import { cn } from "@/utils/cn";

const TONES = { cream: "bg-cream", green: "bg-green" };

/**
 * One sheet of the page's section stack: a full-width block with big rounded top corners that
 * overlaps whatever is above it. `line` draws a line behind the content (see ScrollLine).
 */
export default function Panel({ tone = "cream", line, lineClassName, className, children }) {
  return (
    <div className={cn("relative isolate z-10 overflow-x-clip rounded-t-panel", TONES[tone], className)}>
      {line && <ScrollLine line={line} className={cn("-z-10", lineClassName)} />}
      {children}
    </div>
  );
}
