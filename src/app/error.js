"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-svh items-center bg-green pt-header pb-(--radius-panel)">
      <div className="container">
        <h1 className="max-w-140">We took a wrong turn</h1>
        <p className="mt-5 max-w-120 text-lead">Please try again. If it keeps happening, let us know.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button href="/" variant="paper">
            Back to the start
          </Button>
        </div>
      </div>
    </section>
  );
}
