"use client";

import { useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import Magnetic from "./Magnetic";
import { site } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#story", label: "Story" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  const [chapter, setChapter] = useState({ i: 1, label: "Intro" });

  useGSAP(() => {
    // Hide on scroll down, show on scroll up.
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setHidden(self.direction === 1 && self.scroll() > 200),
    });
    const chapters = document.querySelectorAll<HTMLElement>("[data-chapter]");
    chapters.forEach((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        refreshPriority: -1, // created before the pinned sections, so measure after them
        onToggle: (self) => self.isActive && setChapter({ i: i + 1, label: el.dataset.chapter! }),
      }),
    );
  });

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(href, { duration: 1.6 });
  };
  const total = 8;

  return (
    <header className={`nav ${hidden ? "is-hidden" : ""}`}>
      <a className="nav__mark display" href="#top" onClick={(e) => go(e, "#top")} aria-label="SC — Saif Chekili, back to top">
        SC
      </a>
      <p className="nav__chapter mono" aria-hidden>
        [{String(chapter.i).padStart(2, "0")}/{String(total).padStart(2, "0")}] {chapter.label}
      </p>
      <nav className="nav__links mono" aria-label="Main">
        {links.map((l) => (
          <Magnetic key={l.href}>
            <a className="link" href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}
            </a>
          </Magnetic>
        ))}
      </nav>
      <p className="nav__status mono">
        <span className="dot" /> {site.status}
      </p>
    </header>
  );
}
