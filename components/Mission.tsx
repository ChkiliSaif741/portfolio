"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";
import { mission } from "@/lib/content";

const accent = (word: string) => mission.accent.some((a) => word.toLowerCase().startsWith(a.toLowerCase()));

export default function Mission() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create(".mission__statement", { type: "words" });
      split.words.forEach((w) => accent(w.textContent ?? "") && w.classList.add("is-accent"));
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".mission__statement", start: "top 75%", end: "bottom 40%", scrub: true },
        },
      );
      gsap.from(".mission__sub", {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".mission__sub", start: "top 85%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="mission" ref={root} data-chapter="Mission">
      <p className="label mono">[03] — Mission</p>
      <h2 className="mission__statement">{mission.statement}</h2>
      <p className="mission__sub">
        {mission.sub.split(" ").map((w, i) => (
          <span key={i} className={accent(w) ? "is-accent" : undefined}>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
