"use client";

import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";
import Magnetic from "./Magnetic";
import { contact, site } from "@/lib/content";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create(".contact__title", { type: "words,chars" });
      gsap.from(split.chars, {
        scale: 1.4,
        filter: "blur(16px)",
        autoAlpha: 0,
        stagger: 0.03,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".contact__title", start: "top 80%", once: true },
      });
      gsap.from(".contact__after", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".contact__title", start: "top 60%", once: true } });

      if (!window.matchMedia("(pointer: fine)").matches) return;
      const glow = root.current!.querySelector(".contact__glow");
      const x = gsap.quickTo(glow, "x", { duration: 1.2, ease: "power3" });
      const y = gsap.quickTo(glow, "y", { duration: 1.2, ease: "power3" });
      const move = (e: MouseEvent) => {
        const r = root.current!.getBoundingClientRect();
        x(e.clientX - r.left);
        y(e.clientY - r.top);
      };
      root.current!.addEventListener("mousemove", move);
      return () => root.current?.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  const copy = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="contact" id="contact" ref={root} data-chapter="Contact">
      <span className="contact__glow" aria-hidden />
      <p className="label mono">[08] — Contact</p>
      <h2 className="contact__title display">
        {contact.lines.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </h2>
      <p className="contact__sub contact__after">{contact.sub}</p>
      <div className="contact__actions contact__after">
        <Magnetic>
          <a className="btn" data-cursor="Mail" href={`mailto:${site.email}?subject=${encodeURIComponent("Let's build together")}`}>
            {site.email} <span aria-hidden>↗</span>
          </a>
        </Magnetic>
        <button className="btn-copy mono" onClick={copy} aria-label="Copy email address">
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
      <p className="contact__links mono contact__after">
        <a className="link" href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <a className="link" href={site.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </p>
    </section>
  );
}
