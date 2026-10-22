import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Mission from "@/components/Mission";
import Pillars from "@/components/Pillars";
import Story from "@/components/Story";
import Experience from "@/components/Experience";
import Work, { type ProjectMedia } from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { resolveMedia } from "@/lib/media";
import { moments, projects, story } from "@/lib/content";

export default function Page() {
  // Resolved at build time: whatever exists in public/assets replaces its placeholder.
  const projectMedia: Record<string, ProjectMedia> = Object.fromEntries(
    projects.map((p) => {
      const cover = resolveMedia(`work/${p.slug}/cover`);
      const gallery = ["01", "02", "03", "04"].map((n) => resolveMedia(`work/${p.slug}/${n}`));
      const hasMedia = cover.kind !== "empty" || gallery.some((g) => g.kind !== "empty");
      return [p.slug, { cover, gallery, hasMedia }];
    }),
  );

  return (
    <>
      <Preloader />
      <Nav />
      <main id="top">
        <Hero />
        <Stats />
        <Mission />
        <Pillars />
        <Story photo={resolveMedia(story.photo)} moments={moments.map((m) => resolveMedia(m.stem))} />
        <Experience />
        <Work media={projectMedia} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
