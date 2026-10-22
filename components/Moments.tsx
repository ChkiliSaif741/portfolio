"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import Media from "./Media";
import type { Resolved } from "@/lib/media";
import { moments } from "@/lib/content";

// Horizontal contact-sheet of real moments; empty slots render as unexposed frames.
export default function Moments({ media }: { media: Resolved[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = root.current!.querySelector<HTMLElement>(".moments__track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const move = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>(".moment").forEach((m, i) => {
          gsap.fromTo(m, { yPercent: i % 2 ? 8 : -8 }, { yPercent: i % 2 ? -8 : 8, ease: "none", scrollTrigger: { trigger: m, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
          gsap.fromTo(
            m.querySelector(".moment__media"),
            { filter: "grayscale(0.7) brightness(0.7)" },
            { filter: "grayscale(0) brightness(1)", ease: "none", scrollTrigger: { trigger: m, containerAnimation: move, start: "left 85%", end: "left 35%", scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <div className="moments" ref={root}>
      <div className="moments__head">
        <p className="label mono">Moments</p>
        <h3 className="moments__title display">Beyond the code.</h3>
      </div>
      <ul className="moments__track">
        {moments.map((m, i) => (
          <li className={`moment moment--${i % 3}`} key={m.stem}>
            <div className="moment__media" style={{ aspectRatio: m.ratio }}>
              <Media
                media={media[i]}
                alt="" // the visible caption describes it
                sizes="(max-width: 767px) 92vw, 40vw"
                eager
                label={m.caption}
                index={`Frame ${String(i + 1).padStart(2, "0")} / ${String(moments.length).padStart(2, "0")}`}
              />
            </div>
            <p className="moment__caption mono">{m.caption}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
