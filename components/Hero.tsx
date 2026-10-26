"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, onLoaded, reducedMotion } from "@/lib/gsap";
import ScrubVideo from "./ScrubVideo";
import { hero, site } from "@/lib/content";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const name = root.current!.querySelector<HTMLElement>(".hero__name")!;
      gsap.set("[data-reveal]", { autoAlpha: 1 });
      if (reducedMotion()) return;

      const split = SplitText.create(name, { type: "chars", mask: "chars" });
      gsap.set(split.chars, { yPercent: 110 });
      gsap.set(".hero__intro", { autoAlpha: 0, y: 16 });

      onLoaded(() => {
        gsap.to(split.chars, { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.04 });
        gsap.to(".hero__intro", { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.5 });
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: document.getElementById("hero"), start: "top top", end: "+=150%", scrub: true },
      });
      tl.to(name, { scale: 0.86, yPercent: -18, transformOrigin: "50% 100%", ease: "none" }, 0)
        .fromTo(".hero__headline", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.25 }, 0.3)
        .to(".hero__cue", { autoAlpha: 0, duration: 0.1 }, 0)
        .to(".hero__fade", { opacity: 1, ease: "none", duration: 0.12 }, 0.88);
    },
    { scope: root },
  );

  return (
    <ScrubVideo id="hero" className="hero" src="/assets/video/scene-1-architect" length={1.5} chapter="Intro" eager>
      <div className="hero__inner" ref={root}>
        <p className="hero__eyebrow mono hero__intro">{hero.eyebrow}</p>
        <p className="hero__status mono hero__intro">
          <span className="dot" /> {site.status}
        </p>
        <p className="hero__headline">{hero.headline}</p>
        <p className="hero__sub mono hero__intro">{hero.sub}</p>
        <h1 className="hero__name display" data-reveal aria-label="Saif Chekili">
          <span>Saif</span> <span>Chekili</span>
        </h1>
        <div className="hero__cue mono hero__intro" aria-hidden>
          <span className="hero__cue-line" /> Scroll
        </div>
        <div className="hero__fade" aria-hidden />
      </div>
    </ScrubVideo>
  );
}
