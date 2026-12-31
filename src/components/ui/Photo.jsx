"use client";

import Image from "next/image";
import { useState } from "react";
import Skeleton from "@/components/ui/Skeleton";

/**
 * Every photo on the site: next/image with a skeleton over it until it has loaded. Takes the props
 * of next/image plus `tone`, the skeleton's colour. Its frame needs `relative overflow-hidden`.
 *   <div className="relative h-60 overflow-hidden"><Photo src="…" alt="…" width={736} height={552} className="cover" /></div>
 */
export default function Photo({ tone, alt, ...image }) {
  const [status, setStatus] = useState("loading");

  return (
    <>
      <Image alt={alt} {...image} onLoad={() => setStatus("loaded")} onError={() => setStatus("failed")} />
      {status !== "loaded" && <Skeleton tone={tone} still={status === "failed"} />}
    </>
  );
}
