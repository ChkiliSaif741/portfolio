"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion, onLoaded } from "@/lib/gsap";

type Props = {
  id?: string;
  className?: string;
  /** base path without suffix, e.g. /assets/video/scene-1-architect → -1080.mp4, -720.mp4, .jpg */
  src: string;
  /** pinned scroll length in viewport heights */
  length?: number;
  chapter?: string;
  /** load immediately (the preloader waits for it) instead of after the preloader */
  eager?: boolean;
  children?: React.ReactNode;
};

// Pinned section whose video currentTime follows scroll progress.
export default function ScrubVideo({ id, className = "", src, length = 1.5, chapter, eager, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const v = video.current!;
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      let blobUrl = "";
      let cancelled = false;

      // Download the whole file, then play it from memory. Streaming it instead means every
      // scroll-seek into an unbuffered part fires a new range request, which thrashes the
      // network and can leave a video blank until long after you've scrolled past it.
      const load = async () => {
        const url = `${src}-${mobile ? 720 : 1080}.mp4`;
        try {
          const blob = await (await fetch(url)).blob();
          if (cancelled) return;
          blobUrl = URL.createObjectURL(blob);
          v.src = blobUrl;
        } catch {
          if (cancelled) return;
          v.src = url; // fall back to streaming
        }
        v.preload = "auto";
        v.load();
        // iOS only decodes frames after a play() call.
        v.play().then(() => v.pause()).catch(() => {});
      };
      // The hero loads right away (the preloader waits for it); later videos start as soon
      // as the preloader is done, so they're ready long before you scroll to them.
      if (eager) load();
      else onLoaded(load);
      v.addEventListener("loadedmetadata", () => ScrollTrigger.refresh(), { once: true });

      const cleanup = () => {
        cancelled = true;
        if (blobUrl) URL.revokeObjectURL(blobUrl);
      };
      if (reducedMotion()) return cleanup;

      // Lenis already smooths the scroll, so scrub 1:1 and only seek when the frame changes.
      const frame = 1 / 24;
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: () => `+=${(mobile ? Math.min(length, 1.2) : length) * 100}%`,
        pin: true,
        onUpdate: (self) => {
          if (v.readyState < 1 || !v.duration) return;
          const t = self.progress * (v.duration - 0.05);
          if (Math.abs(v.currentTime - t) >= frame) v.currentTime = t;
        },
      });
      return cleanup;
    },
    { scope: section },
  );

  return (
    <section ref={section} id={id} className={`scrub ${className}`} data-chapter={chapter}>
      <div className="scrub__media">
        <video ref={video} muted playsInline preload="none" poster={`${src}.jpg`} aria-hidden />
      </div>
      <div className="scrub__overlay">{children}</div>
    </section>
  );
}
