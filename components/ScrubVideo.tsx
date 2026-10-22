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
  children?: React.ReactNode;
};

// Pinned section whose video currentTime follows scroll progress.
export default function ScrubVideo({ id, className = "", src, length = 1.5, chapter, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const v = video.current!;
      const mobile = window.matchMedia("(max-width: 767px)").matches;

      // Load only when the section is within one viewport.
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          // Wait for the preloader so the video doesn't compete with first paint.
          onLoaded(() => {
            v.src = `${src}-${mobile ? 720 : 1080}.mp4`;
            v.preload = "auto";
            v.load();
            // iOS only buffers after a play() call.
            v.play().then(() => v.pause()).catch(() => {});
          });
        },
        { rootMargin: "100% 0px" },
      );
      io.observe(section.current!);

      if (reducedMotion()) return () => io.disconnect();

      const proxy = { t: 0 };
      gsap.to(proxy, {
        t: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${(mobile ? Math.min(length, 1.2) : length) * 100}%`,
          pin: true,
          scrub: 0.5,
        },
        onUpdate: () => {
          if (v.readyState >= 1 && v.duration) v.currentTime = proxy.t * (v.duration - 0.05);
        },
      });
      v.addEventListener("loadedmetadata", () => ScrollTrigger.refresh(), { once: true });
      return () => io.disconnect();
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
