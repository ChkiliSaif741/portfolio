import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import { site } from "@/lib/content";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Final-year engineering student at ESPRIT building mobile and web products powered by AI and automation. Open to PFE internships from December 2026.";

export const metadata: Metadata = {
  metadataBase: new URL("https://saif-chekili.vercel.app"),
  title: "Saif Chekili — Mobile, Full-Stack & AI Developer",
  description,
  openGraph: { title: "Saif Chekili — Mobile, Full-Stack & AI Developer", description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0A0A0B" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Mobile & Full-Stack Developer",
  email: `mailto:${site.email}`,
  alumniOf: "ESPRIT — École Supérieure Privée d'Ingénierie et de Technologies",
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} is-loading`}>
      <body>
        {/* Must run before the browser restores scroll; pinned sections expect to start at the top. */}
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {"history.scrollRestoration='manual'"}
        </Script>
        <noscript>
          <style>{`.is-loading{overflow:auto}.preloader{display:none}[data-reveal]{visibility:visible!important}.media-img{opacity:1!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
        <div className="grain" aria-hidden />
        <Cursor />
      </body>
    </html>
  );
}
