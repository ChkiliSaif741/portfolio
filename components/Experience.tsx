"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { experience, promises } from "@/lib/content";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".job").forEach((row) => {
        gsap.from(row.querySelector(".job__rule"), { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, ease: "expo.inOut", scrollTrigger: { trigger: row, start: "top 85%", once: true } });
        gsap.from(row.querySelectorAll(".job__company, .job__meta, .job__text"), { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 85%", once: true } });
      });
    },
    { scope: root },
  );

  return (
    <section className="experience" ref={root} data-chapter="Experience">
      <p className="label mono">[06] — Experience</p>
      <h2 className="section-title display">Where I&apos;ve shipped.</h2>
      <ul>
        {experience.map((j) => (
          <li className="job" key={j.company}>
            <span className="job__rule" aria-hidden />
            <h3 className="job__company display">{j.company}</h3>
            <p className="job__meta mono">
              {j.role}
              <br />
              {j.period}
            </p>
            <p className="job__text">{j.text}</p>
          </li>
        ))}
      </ul>
      <ul className="promises mono">
        {promises.map((p, i) => (
          <li key={p}>
            <span>0{i + 1}</span> {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
