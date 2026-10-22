"use client";

import { useRef } from "react";
import { useLenis } from "./SmoothScroll";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { stats, marquee } from "@/lib/content";

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      if (reducedMotion()) return;
      root.current!.querySelectorAll<HTMLElement>(".stat__num").forEach((el) => {
        const target = Number(el.dataset.value);
        const n = { v: 0 };
        gsap.to(n, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          snap: { v: 1 },
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
          onUpdate: () => (el.textContent = String(n.v)),
        });
      });
      gsap.from(".stat__text", {
        y: 24,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
      gsap.from(".stats__rule", {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root },
  );

  // Marquee speed follows scroll velocity.
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const loop = gsap.to(".marquee__track", { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
      if (!lenis) return;
      const onScroll = ({ velocity }: { velocity: number }) => {
        gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(velocity) / 4, 6), duration: 0.3, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1, delay: 0.3 });
      };
      lenis.on("scroll", onScroll);
      return () => lenis.off("scroll", onScroll);
    },
    { scope: root, dependencies: [lenis] },
  );

  return (
    <section className="stats" ref={root} data-chapter="Proof">
      <span className="stats__rule" aria-hidden />
      <ul className="stats__grid">
        {stats.map((s) => (
          <li className="stat" key={s.label}>
            <p className="stat__value display">
              {s.prefix}
              <span className="stat__num" data-value={s.value}>
                {s.value}
              </span>
              {s.suffix}
            </p>
            <div className="stat__text">
              <p className="stat__label">{s.label}</p>
              <p className="stat__sub mono">{s.sub}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="marquee mono">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1}>
              {marquee.map((m) => `${m} · `).join("")}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
