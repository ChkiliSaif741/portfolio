"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Resolved } from "@/lib/media";

type Props = {
  media: Resolved;
  alt: string;
  sizes: string;
  /** placeholder label, e.g. a caption or project name */
  label?: string;
  index?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  /** eager for images inside horizontally-translated tracks, where lazy loading starts too late */
  eager?: boolean;
};

// One media slot: image, in-view looping video, or a designed "unexposed frame" placeholder.
export default function Media({ media, alt, sizes, label, index, fit = "cover", priority, eager }: Props) {
  if (media.kind === "image")
    return (
      <Image
        src={media.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : eager ? "eager" : "lazy"}
        className="media-img"
        onLoad={(e) => e.currentTarget.classList.add("is-loaded")}
        style={{ objectFit: fit }}
      />
    );
  if (media.kind === "video") return <LoopVideo src={media.src} poster={media.poster} fit={fit} />;
  return (
    <div className="frame-empty" role="img" aria-label={`${alt} — media coming soon`}>
      <span className="frame-empty__corners" aria-hidden />
      {label && <span className="frame-empty__label mono">{label}</span>}
      {index && <span className="frame-empty__index mono">{index}</span>}
    </div>
  );
}

function LoopVideo({ src, poster, fit }: { src: string; poster?: string; fit: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" style={{ objectFit: fit as "cover" }} />;
}
