"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import Media from "./Media";
import type { Project } from "@/lib/content";
import type { ProjectMedia } from "./Work";

// Native <dialog>: focus trap, Esc and inert background come for free.
export default function ProjectPanel({ project, media, onClose }: { project?: Project; media?: ProjectMedia; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const d = dialog.current!;
    if (!project) return;
    d.showModal();
    lenis?.stop();
    gsap.fromTo(d, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.8, ease: "expo.out" });
    gsap.from(d.querySelectorAll(".panel__anim"), { y: 30, autoAlpha: 0, stagger: 0.06, duration: 0.8, ease: "expo.out", delay: 0.2 });
    return () => {
      lenis?.start();
    };
  }, [project, lenis]);

  const close = () => {
    gsap.to(dialog.current, {
      clipPath: "inset(0 0 0 100%)",
      duration: 0.5,
      ease: "expo.in",
      onComplete: () => {
        dialog.current?.close();
        onClose();
      },
    });
  };

  const gallery = media?.gallery.filter((g) => g.kind !== "empty") ?? [];

  return (
    <dialog
      ref={dialog}
      className="panel"
      aria-labelledby="panel-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === dialog.current && close()}
    >
      {project && media && (
        <div className="panel__inner" data-lenis-prevent>
          <button className="panel__close mono" onClick={close} aria-label="Close project">
            ✕ Close
          </button>
          <p className="label mono panel__anim">
            {project.year} — {project.role}
          </p>
          <h2 id="panel-title" className="panel__title display panel__anim">
            {project.name}
          </h2>
          <div className="panel__hero panel__anim">
            <Media media={media.cover} alt={`${project.name} overview`} sizes="(max-width: 767px) 100vw, 60vw" label={project.name} fit="contain" />
          </div>
          <p className="panel__desc panel__anim">{project.description}</p>
          <ul className="work__features panel__anim">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ul className="chips mono panel__anim">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {gallery.length > 0 && (
            <ul className={`panel__gallery panel__gallery--${project.frame}`}>
              {gallery.map((g, i) => (
                <li key={i} className={`frame--${project.frame}`}>
                  <Media media={g} alt={`${project.name} screenshot ${i + 1}`} sizes="(max-width: 767px) 50vw, 30vw" fit="contain" />
                </li>
              ))}
            </ul>
          )}
          {project.links?.length ? (
            <p className="panel__links mono">
              {project.links.map((l) => (
                <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </p>
          ) : null}
        </div>
      )}
    </dialog>
  );
}
