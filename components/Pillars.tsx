"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";
import ScrubVideo from "./ScrubVideo";
import { pillars } from "@/lib/content";

export default function Pillars() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;

      const title = SplitText.create(".pillars__title", { type: "words", mask: "words" });
      gsap.timeline({ scrollTrigger: { trigger: "#crafts", start: "top top", end: "+=150%", scrub: true } })
        .from(title.words, { yPercent: 110, stagger: 0.05, duration: 0.3, ease: "power3.out" }, 0.05)
        .to(".pillars__title", { autoAlpha: 0, y: -60, duration: 0.2 }, 0.75);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = root.current!.querySelector<HTMLElement>(".pillars__track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const move = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".pillars__h",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".pillar").forEach((panel) => {
          gsap.from(panel.querySelectorAll(".pillar__stack li"), {
            y: 20,
            autoAlpha: 0,
            stagger: 0.04,
            ease: "expo.out",
            scrollTrigger: { trigger: panel, containerAnimation: move, start: "left 60%", once: true },
          });
          gsap.fromTo(
            panel.querySelector(".pillar__num"),
            { xPercent: 30 },
            { xPercent: -30, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: move, start: "left right", end: "right left", scrub: true } },
          );
        });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>(".pillar").forEach((panel) =>
          gsap.from(panel.children, { y: 30, autoAlpha: 0, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: panel, start: "top 75%", once: true } }),
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <ScrubVideo id="crafts" className="pillars-intro" src="/assets/video/scene-2-pocket-universe" length={1.5} chapter="Crafts">
        <h2 className="pillars__title display">Three crafts. One builder.</h2>
      </ScrubVideo>
      <section className="pillars__h" aria-label="What I build">
        <div className="pillars__track">
          {pillars.map((p, i) => (
            <article className="pillar" key={p.title}>
              <span className="pillar__num display" aria-hidden>
                0{i + 1}
              </span>
              <p className="label mono">0{i + 1} — {p.title}</p>
              <h3 className="pillar__promise display">{p.promise}</h3>
              <p className="pillar__body">{p.body}</p>
              <ul className="pillar__stack mono">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="pillar__proof mono">Proof → {p.proof.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
