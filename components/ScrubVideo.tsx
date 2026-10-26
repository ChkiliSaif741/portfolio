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
  /** load immediately (the preloader waits for it) instead of when the section gets near */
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
      const load = () => {
        v.src = `${src}-${mobile ? 720 : 1080}.mp4`;
        v.preload = "auto";
        v.load();
        // iOS only buffers after a play() call.
        v.play().then(() => v.pause()).catch(() => {});
      };

      let io: IntersectionObserver | undefined;
      if (eager) load();
      else {
        // Start when the section is within one viewport, after the preloader.
        io = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            io!.disconnect();
            onLoaded(load);
          },
          { rootMargin: "150% 0px" },
        );
        io.observe(section.current!);
      }
      v.addEventListener("loadedmetadata", () => ScrollTrigger.refresh(), { once: true });

      if (reducedMotion()) return () => io?.disconnect();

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
      return () => io?.disconnect();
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
