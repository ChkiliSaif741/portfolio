"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";

/** Resolves once the hero video can play through (so scroll-scrubbing works from the first scroll), or after a cap. */
function heroVideoReady(maxMs = 6000) {
  return new Promise<void>((resolve) => {
    const v = document.querySelector<HTMLVideoElement>("#hero video");
    if (!v || v.readyState >= 4) return resolve();
    v.addEventListener("canplaythrough", () => resolve(), { once: true });
    v.addEventListener("error", () => resolve(), { once: true });
    setTimeout(resolve, maxMs);
  });
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [gone, setGone] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (loaded) lenis?.start();
    else lenis?.stop();
  }, [lenis, loaded]);

  // Dispatched from an effect, not a GSAP callback, so listeners' tweens
  // don't get adopted (and later reverted) by this component's GSAP context.
  useEffect(() => {
    if (!loaded) return;
    document.documentElement.classList.remove("is-loading");
    (window as Window & { __loaded?: boolean }).__loaded = true;
    window.dispatchEvent(new Event("app:loaded"));
  }, [loaded]);

  useGSAP(
    () => {
      if (!root.current) return; // already gone (e.g. after a hot reload)
      if (reducedMotion()) {
        setLoaded(true);
        setGone(true);
        return;
      }
      const el = root.current;
      const counter = el.querySelector(".preloader__count")!;
      const bar = el.querySelector(".preloader__bar");
      const count = { v: 0 };
      const render = () => (counter.textContent = String(Math.round(count.v)).padStart(3, "0"));

      // Count to 90 while the hero video buffers, then finish once it's ready.
      const intro = gsap
        .timeline()
        .to(count, { v: 90, duration: 1.1, ease: "power2.inOut", onUpdate: render })
        .to(bar, { scaleX: 0.9, duration: 1.1, ease: "power2.inOut" }, 0);

      Promise.all([heroVideoReady(), intro.then()]).then(() => {
        if (!root.current) return;
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(count, { v: 100, duration: 0.3, ease: "power2.out", onUpdate: render })
          .to(bar, { scaleX: 1, duration: 0.3, ease: "power2.out" }, "<")
          .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.1")
          .call(() => setLoaded(true), [], "-=0.45");
      });
    },
    { scope: root },
  );

  if (gone) return null;
  return (
    <div className="preloader" ref={root} aria-hidden>
      <span className="preloader__name mono">Saif Chekili — Portfolio 2026</span>
      <span className="preloader__count">000</span>
      <span className="preloader__bar" />
    </div>
  );
}
