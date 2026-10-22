"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";
import Media from "./Media";
import Moments from "./Moments";
import type { Resolved } from "@/lib/media";
import { story } from "@/lib/content";

// **bold** → <strong>
const rich = (text: string) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function Story({ photo, moments }: { photo: Resolved; moments: Resolved[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      // The warm chapter: page background shifts while Story is on screen.
      gsap.to(document.body, {
        backgroundColor: "#14100B",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 60%", end: "top top", scrub: true },
      });
      gsap.to(document.body, {
        backgroundColor: "#0A0A0B",
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "bottom bottom", end: "bottom top", scrub: true },
      });

      gsap.fromTo(
        ".story__photo",
        { clipPath: "inset(18% 12% 18% 12%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".story__intro", start: "top 85%", end: "top 15%", scrub: true } },
      );
      gsap.fromTo(".story__photo img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".story__intro", start: "top bottom", end: "bottom top", scrub: true } });

      const head = SplitText.create(".story__headline", { type: "lines", mask: "lines" });
      gsap.from(head.lines, { yPercent: 105, stagger: 0.1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".story__headline", start: "top 80%", once: true } });
      gsap.utils.toArray<HTMLElement>(".story__text p").forEach((p) =>
        gsap.from(p, { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: p, start: "top 88%", once: true } }),
      );
      gsap.from(".timeline__line", { scaleX: 0, transformOrigin: "0 50%", ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 85%", end: "top 45%", scrub: true } });
      gsap.from(".timeline li", { autoAlpha: 0.2, stagger: 0.25, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 85%", end: "top 45%", scrub: true } });
    },
    { scope: root },
  );

  return (
    <section className="story" id="story" ref={root} data-chapter="Story">
      <div className="story__intro">
        <div className="story__photo">
          <Media media={photo} alt={story.photoAlt} sizes="(max-width: 767px) 100vw, 45vw" label="FutureMakers · Nice" eager />
        </div>
        <div className="story__text">
          <p className="label mono">[05] — Story</p>
          <h2 className="story__headline display">{story.headline}</h2>
          {story.paragraphs.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
          <ul className="story__langs mono" aria-label="Languages">
            {story.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="timeline mono">
        <span className="timeline__line" aria-hidden />
        {story.timeline.map((t) => (
          <li key={t.year}>
            <span className="timeline__year">{t.year}</span>
            <span>{t.text}</span>
          </li>
        ))}
      </ol>

      <Moments media={moments} />
    </section>
  );
}
