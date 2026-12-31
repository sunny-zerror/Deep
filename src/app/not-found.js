import Button from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-green pt-header pb-(--radius-panel)">
      <div className="container">
        <h1 className="max-w-140 text-balance" data-heading-effect>
          This road isn’t open yet
        </h1>
        <p className="mt-5 max-w-120 text-lead" data-para-effect>
          The page you’re looking for has moved, or we’re still building it.
        </p>
        <div className="mt-8" data-reveal>
          <Button href="/" variant="paper" star>
            Back to the start
          </Button>
        </div>
      </div>
    </section>
  );
}
