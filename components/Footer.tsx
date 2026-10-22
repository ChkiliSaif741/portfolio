"use client";

import { useEffect, useState } from "react";
import { useLenis } from "./SmoothScroll";
import { site } from "@/lib/content";

const tunisTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Tunis" }).format(new Date());

export default function Footer() {
  const lenis = useLenis();
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(tunisTime());
    const id = setInterval(() => setTime(tunisTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  const top = () => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="footer">
      <div className="footer__row mono">
        <span>© 2026 {site.name}</span>
        <span>Tunis {time} (GMT+1)</span>
        <nav className="footer__links" aria-label="Footer">
          <a className="link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link" href={`mailto:${site.email}`}>Email</a>
          <button className="link" onClick={top}>Back to top ↑</button>
        </nav>
      </div>
      <p className="footer__word display" aria-hidden>
        Saif Chekili
      </p>
    </footer>
  );
}
