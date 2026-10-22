"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import Media from "./Media";
import ProjectPanel from "./ProjectPanel";
import type { Resolved } from "@/lib/media";
import { projects, site } from "@/lib/content";

export type ProjectMedia = { cover: Resolved; gallery: Resolved[]; hasMedia: boolean };

export default function Work({ media }: { media: Record<string, ProjectMedia> }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".work__row").forEach((row) =>
        gsap.from(row, { y: 50, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 92%", once: true } }),
      );

      // Floating cover preview follows the cursor (desktop only).
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const x = gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" });
      const y = gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" });
      const move = (e: MouseEvent) => {
        x(e.clientX + 24);
        y(e.clientY - 120);
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  const active = projects.find((p) => p.slug === open);
  const hoveredMedia = hovered ? media[hovered] : null;

  return (
    <section className="work" id="work" ref={root} data-chapter="Work">
      <div className="work__head">
        <p className="label mono">[07] — Selected work</p>
        <h2 className="section-title display">
          Selected work <sup className="mono">({String(projects.length).padStart(2, "0")})</sup>
        </h2>
      </div>

      <ul className="work__list" onMouseLeave={() => setHovered(null)}>
        {projects.map((p, i) => {
          const m = media[p.slug];
          const head = (
            <>
              <span className="work__num mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="work__name display">{p.name}</span>
              <span className="work__one">{p.oneLiner}</span>
              <span className="work__tags mono">{p.status ?? p.year}</span>
            </>
          );
          return (
            <li className={`work__row ${hovered && hovered !== p.slug ? "is-dim" : ""}`} key={p.slug}>
              {m.hasMedia ? (
                <button
                  className="work__head-row"
                  data-cursor="View"
                  onMouseEnter={() => setHovered(p.slug)}
                  onFocus={() => setHovered(p.slug)}
                  onClick={() => setOpen(p.slug)}
                >
                  {head}
                </button>
              ) : (
                <details className="work__details">
                  <summary className="work__head-row" data-cursor="Read" onMouseEnter={() => setHovered(null)}>
                    {head}
                  </summary>
                  <div className="work__card">
                    <p className="work__desc">{p.description}</p>
                    <ul className="work__features">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <ul className="chips mono">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <p className="mono work__role">{p.role}</p>
                  </div>
                </details>
              )}
            </li>
          );
        })}
      </ul>

      <a className="work__more mono link" href={site.github} target="_blank" rel="noreferrer">
        More on GitHub ↗
      </a>

      <div className={`work__preview ${hoveredMedia ? "is-on" : ""}`} ref={preview} aria-hidden>
        {projects
          .filter((p) => media[p.slug].hasMedia)
          .map((p) => (
            <div key={p.slug} className={`work__preview-item ${hovered === p.slug ? "is-active" : ""}`}>
              <Media media={media[p.slug].cover} alt="" sizes="420px" label={p.name} />
            </div>
          ))}
      </div>

      <ProjectPanel project={active} media={active ? media[active.slug] : undefined} onClose={() => setOpen(null)} />
    </section>
  );
}
