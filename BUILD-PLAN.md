# SAIF CHEKILI — Master Build Plan

> Creative brief + implementation spec for Claude Code
> Project: Personal portfolio · Owner: Saif Chekili · Version 1.0 · 20 October 2026

---

# PART I — CREATIVE BRIEF

## 1. Website Overview

| | |
|---|---|
| **Type** | Cinematic personal portfolio |
| **Owner** | Saif Chekili, final-year computer engineering student (Bac+5) at ESPRIT, Tunis |
| **Primary goal** | Get Saif his **PFE / end-of-studies internship** (mobile, full-stack, AI) in Tunisia or France, available **from December 2026** |
| **Secondary goal** | Be the one link he puts on every CV, LinkedIn post and hackathon slide, so it has to be memorable within 5 seconds |
| **Primary audience** | Tech leads, CTOs and recruiters at startups, product studios and engineering teams in Tunisia and France |
| **Secondary audience** | Hackathon juries, incubators, Erasmus+ / international programme coordinators, fellow developers |
| **Single desired action** | Click **"Let's build together"**, which sends an email to `chkilisaif776@gmail.com` |
| **Benchmark** | Awwwards Site-of-the-Day craft: cinematic scroll storytelling, huge kinetic type, film grain, buttery Lenis scroll |

## 2. Core Positioning

**One-liner (improved)**
> I build mobile and web products powered by AI and automation, and I ship them.

**Positioning statement**
> For teams that need an engineer who can take an idea from Figma to App Store to production server, Saif Chekili is a mobile and full-stack developer who wires **AI and automation into real products**. Most students prototype; Saif ships: native Android and iOS apps, Next.js platforms deployed with Docker and CI/CD, and n8n / Make / LLM agents that do real work.

**Mission (generated, since Q4 was skipped)**
> Software should do the repetitive work so people can do the meaningful work. I build apps where AI and automation actually change someone's day, not just a demo.

**Proof pillars**: why believe him
1. **Winner, Bal de Projets 2026** (XORA), plus 4th place in the incubation competition
2. **Top 5 ESPRIT students** selected for Erasmus+ FutureMakers, Nice
3. **14+ projects shipped** across mobile, web, AI, AR and hardware

**Key messages, in priority order**
1. Full range: mobile + web + AI. One person, end-to-end.
2. Ships to production: VPS, Docker, CI/CD, Fly.io, Vercel.
3. Proven under pressure: hackathons, real clients, changing requirements.
4. International, collaborative and comfortable on stage.
5. Available for a PFE internship from December 2026.

## 3. Brand Personality

| Is | Is not |
|---|---|
| Cinematic, futuristic | Sci-fi cosplay, neon overload |
| Premium, restrained | Flashy template, gradient soup |
| Bold, confident | Arrogant, "rockstar ninja" |
| Precise, engineered | Cold, corporate |
| Warm underneath | Cutesy |

**Voice:** short declarative sentences. Verbs over adjectives. First person. Concrete numbers. No buzzword stacking.
**Archetype:** *The Builder*, a quiet operator who lets the shipped work speak.

## 4. Visual Direction

**Concept: "Signal in the Void."**
A pure black stage. Saif and his work are the only light sources. An **ion-blue signal** (`#3D7BFF`) pulses through the site like data through a network: it lights the rim of his silhouette, traces underlines, fills counters and glows on the CTA. The one deliberate break is the Story chapter: real, warm-graded FutureMakers photography that marks the human, international side.

- Black void and grain: every section sits on near-black with animated film grain at 6–8% opacity.
- Massive type: names and headlines run edge to edge (`clamp` up to ~22vw), expanded widths, tight leading.
- Monospace metadata: small JetBrains Mono labels (`[01] — MOBILE`, coordinates, timestamps) give an engineered, technical-document feel.
- Thin hairlines (1px, 12% bone) divide sections like a blueprint.
- No stock icons, no emoji, no glassmorphism cards, no purple gradients.

---

## 5. Higgsfield Seedance 2.0 — Asset Generation

### 5.1 Identity reference
- **Reference image:** `Media/My_Image.jpeg` (head and shoulders, glasses, short dark hair, light beard, warm smile).
- Upload it as the **character / identity reference** for **all three generations** so the face stays consistent.
- The reference shirt carries a third-party "RICH" logo. Every prompt specifies a **plain black crew-neck t-shirt, no logos, no text**.

### 5.2 Global generation settings

| Setting | Value |
|---|---|
| Model | Seedance 2.0 (Higgsfield) |
| Mode | Image-to-video with character reference |
| Resolution | **1080p** (1920×1080) |
| Aspect | **16:9** |
| Duration | **10 s** (acceptable range 8–12 s) |
| FPS | 24 |
| Camera | One continuous move per shot, no cuts |
| Audio | None (the site is silent) |

**Global negative prompt (append to all):**
`logos, text on clothing, watermark, subtitles, extra fingers, distorted face, face morphing, changing identity, glasses disappearing, cartoon, plastic skin, oversaturated neon, lens flare spam, jump cuts, shaky handheld`

**Selection rule:** generate **3–4 takes per scene** and keep the take with the most stable face and the cleanest first and last frames, since the site holds on those frames.

### 5.3 Output files (drop raw downloads here)

```
Media/raw/scene-1-architect.mp4        ✅ delivered (Kling 3.0 Pro via ElevenLabs, 8 s, 1080p, 24 fps)
Media/raw/scene-2-pocket-universe.mp4  ✅ delivered (Kling 3.0 Pro via ElevenLabs, 8 s, 1080p, 24 fps)
```

**What was actually done:** Higgsfield stills were generated first, cropped to 16:9 without the watermark (`Media/stills/`), and animated as start frames in Kling 3.0 Pro with motion-only prompts and a small 30° camera arc so the face stays stable. Scene 3 was **dropped**: real FutureMakers photos tell that story better than an AI scene (see §12).

The encoding pipeline in §23.4 turns these into `/public/assets/...`.

---

## 6. The Three Cinematic Scenes

Three **separate** shots, each anchoring one chapter of the site.

### Scene 1 — THE ARCHITECT · Hero · Web development
**Site placement:** Hero (pinned, scroll-scrubbed)

**Prompt:**
> Cinematic night scene. The young man from the reference image (same face, short dark hair, rectangular dark-frame glasses, light beard), wearing a plain black crew-neck t-shirt, sits at a minimal dark desk in a black void studio. A wide monitor lights his face with cool blue light. Around him float translucent holographic panels: lines of TypeScript code, a clean web dashboard UI, and an automation workflow graph of connected nodes with pulses of electric blue (#3D7BFF) light travelling between them. Strong ion-blue rim light outlines his shoulders and hair, deep shadows everywhere else. The camera starts behind his right shoulder and pushes in slowly while arcing around to a three-quarter front view. At the end he glances up from the screen toward the lens with a calm, confident slight smile. Shallow depth of field, anamorphic feel, subtle film grain, premium tech-commercial look, photoreal.

**Mood:** a developer shipping a platform at 2 a.m., focused and in control. Not a "hacker in a hoodie" cliché.
**Hold frames:** first frame = over-the-shoulder screen glow; last frame = eye contact.

### Scene 2 — THE POCKET UNIVERSE · Mobile development
**Site placement:** Pillars intro / Mobile chapter (pinned, scroll-scrubbed)

**Prompt:**
> The young man from the reference image (same face, glasses, plain black crew-neck t-shirt, no logos) stands in a pure black void, holding a smartphone at chest height. The phone screen glows and lights his face from below. He flicks his thumb across the screen and crisp mobile app interfaces burst out of the phone: app screens, home-screen widgets, notification cards, toggle switches and charts. They expand into floating 3D panels that orbit around him in a slow spiral, joined by thin glowing gyroscope rings and sensor readout graphs in electric blue (#3D7BFF). The camera performs a slow, smooth 180-degree orbit around him from front-left to front-right. Ion-blue rim light, soft volumetric haze, photoreal, premium product-launch aesthetic, subtle film grain.

**Mood:** a phone becomes a universe; wonder plus precision.
**Hold frames:** first frame = phone glow on face; last frame = full orbiting UI constellation.

### Scene 3 — replaced by real photos
The AI-generated Nice scene did not look like Saif, and he really was there. The Story chapter now opens with **real FutureMakers photography** (a full-bleed photo of Saif presenting at the whiteboard, warm-graded), followed by the Moments filmstrip.

---

## 7. Website Structure

Single page, ten chapters, with a mono index in the corner (`[03/10]`) that updates on scroll.

| # | Section | Component | Scene |
|---|---|---|---|
| 00 | Preloader | `Preloader.tsx` | — |
| — | Nav (fixed) | `Nav.tsx` | — |
| 01 | Hero | `Hero.tsx` | **Scene 1** |
| 02 | Animated stats strip | `Stats.tsx` | — |
| 03 | Mission | `Mission.tsx` | — |
| 04 | Three pillars | `Pillars.tsx` | **Scene 2** |
| 05 | Story | `Story.tsx` | real photos |
| 06 | Experience (service section) | `Experience.tsx` | — |
| 07 | Featured work | `Work.tsx` | — |
| 08 | Final CTA | `Contact.tsx` | — |
| 09 | Footer | `Footer.tsx` | — |

Supporting: `Grain.tsx` (overlay), `ScrubVideo.tsx` (shared scrubbed-video player), `Cursor.tsx` (desktop custom cursor).

---

## 8. Hero Section

**Layout:** full-viewport, pinned for ~200vh of scroll. Scene 1 fills the frame (`object-fit: cover`), with a bottom vignette into black.

**Copy**
- Eyebrow (mono, top-left): `SOFTWARE ENGINEER — TUNIS → ANYWHERE`
- Name (giant, bottom, edge to edge): **SAIF CHEKILI**
- Headline (right column, ~28ch): **I build mobile & web products that think for themselves.**
- Sub (mono, small): `Mobile · Full-stack · AI & Automation`
- Status chip (top-right, pulsing ion dot): `● Open to PFE internships — Dec 2026`
- Scroll cue: a thin vertical line with a travelling dot, labelled `SCROLL`

**Motion**
1. After the preloader, each letter of SAIF CHEKILI rises from a mask (`yPercent: 110 → 0`, stagger 0.04, `expo.out`, 1.4s).
2. As you scroll the pinned hero, the video scrubs 0 → 1 (the push-in plays with scroll).
3. The name scales from 1 → 0.85 and drifts up; the headline fades in line by line at 35% progress.
4. At 90%, the last frame (eye contact) holds and the whole hero fades to black into Stats.

**Fallback (before the video exists):** the reference photo, graded as an ion-blue duotone with slow Ken-Burns zoom and grain.

## 9. Animated Stats Strip

Three oversized stats separated by vertical hairlines, plus an infinite tech marquee underneath.

| Value | Label |
|---|---|
| **01** | Winner — Bal de Projets 2026 · XORA *(+ 4th, incubation competition)* |
| **Top 5** | ESPRIT students selected — Erasmus+ FutureMakers, Nice |
| **14+** | Projects shipped — mobile, web, AI, AR & hardware |

**Motion:** numbers count up with GSAP (`snap: 1`) when 60% visible; digits use tabular figures. Labels split by line and slide in. A hairline draws across (`scaleX 0 → 1`).

**Marquee** (mono, 12% bone, infinite, speed reacts to scroll velocity):
`FLUTTER · KOTLIN · SWIFTUI · REACT NATIVE · NEXT.JS · NESTJS · GO · DOCKER · N8N · MAKE · RAG · LLM AGENTS · POSTGRESQL · MONGODB ·`

## 10. Mission Section

Full-viewport statement, centered-left, giant (6–7vw).

> **Software should do the repetitive work — so people can do the meaningful work.**
> I build apps where AI and automation actually change someone's day.

**Motion:** a word-by-word scroll-scrubbed reveal. Words start at 15% opacity and light up to 100% as you scroll, with "AI" and "automation" lighting up in ion blue. Small mono caption bottom-right: `[03] — MISSION`.

## 11. Three Pillars Section

**Intro:** pinned Scene 2 (Pocket Universe) scrubs for ~150vh with the overlay title **"Three crafts. One builder."**

**Then:** a horizontal pinned scroll of three full-height panels. Each panel has a giant index numeral, a title, a one-line promise, a stack list, and "proof" (projects that demonstrate it).

| | 01 — MOBILE | 02 — FULL-STACK WEB | 03 — AI & AUTOMATION |
|---|---|---|---|
| **Promise** | Native feel, on every platform. | From interface to infrastructure. | Software that does the work. |
| **Body** | Cross-platform and native apps, from pixel to platform API: background services, accessibility APIs, home-screen widgets, device sensors. | Next.js front-ends, NestJS & Go back-ends, real-time APIs, shipped with Docker, Nginx and CI/CD to real servers. | LLM integration, RAG over vector databases, AI agents and n8n / Make workflows wired into real products. |
| **Stack** | Flutter · Kotlin / Jetpack Compose · Swift / SwiftUI · **React Native (Expo)** · Riverpod · MVVM · Clean Architecture | Next.js · React · TypeScript · NestJS · Go (Gin) · PostgreSQL · MongoDB · WebSocket · Docker · GitHub Actions | n8n · **Make** · LLM APIs (Gemini, Gemma) · RAG · Vector DB · AI Agents · Computer Vision · Web scraping |
| **Proof** | MOVIQ · MacRemote · Handscroll · 3S Spring game bot | XORA · TILI · ThirdEye | XORA n8n assistant · JobPilot · Inspark agent |

**Motion:** pinned track translates `xPercent` by -200 with scroll; numerals parallax at 0.6× speed; the stack list items stagger in when each panel reaches center; the background tint shifts subtly per panel.

## 12. Story Section

**Intro:** a full-bleed real photo (Saif presenting at the FutureMakers whiteboard), warm-graded, revealed with a clip-path wipe and slow scroll-linked zoom; the warm palette enters for this chapter only (the background interpolates to `#14100B`).

**Headline:** **From Kélibia to the world stage.**

**Story copy (rewritten)**
> I grew up in Kélibia, a small coastal town in Tunisia, taking things apart to see how they worked. At ESPRIT that curiosity became engineering, and I finished **first in my class three years out of four**.
>
> I learn fastest by shipping. I've built native apps for Android and iOS, platforms that run in Docker on real servers, and AI agents that read, decide and act. I've reverse-engineered a mobile game to build a computer-vision bot, delivered a full platform in **42 hours** at a hackathon, and taken **XORA** from idea to the winning project of Bal de Projets 2026.
>
> In summer 2026 I was one of **five ESPRIT students selected** for Erasmus+ FutureMakers in Nice, three weeks with 200 young leaders from around the world. I gave a talk, ran workshops, mentored, and came back a sharper communicator and a better teammate.
>
> Now I'm looking for my final challenge as a student: a **PFE internship** where I can build something that matters.

**Timeline (horizontal hairline, mono labels, nodes light up as scrolled):**
`2022 — ESPRIT engineering cycle` → `2025 — Inspark Ariena · Maratech hackathon` → `2026 — 3S Spring · Bal de Projets winner · FutureMakers Nice` → `Dec 2026 — Your team?`

**Languages chip row:** Arabic (native) · English (C1) · French (B2) · Italian (A2)

### 12.1 "Moments" gallery (international experience & soft skills) — media placeholders

Right after the story copy comes a **horizontal, scroll-driven filmstrip** of real moments. Saif will add the photos and videos later, so every slot ships as a **designed placeholder** that is swapped automatically when the file appears (see §23.8).

**Layout:** a pinned horizontal track of mixed-size frames (tall 3:4, wide 16:9, square 1:1) with staggered vertical offsets, like a contact sheet. Each frame has a mono caption below: `NICE · JUL 2026 — Opening talk`. Frames parallax at different speeds; the active frame is at full color and the others are desaturated to 40%.

| Slot | Folder / file stem | Ratio | Caption | Type |
|---|---|---|---|---|
| M1 | `moments/futuremakers-workshop` | 3:4 | NICE · JUL 2026 — Leading a workshop | ✅ LinkedIn |
| M2 | `moments/futuremakers-stage` | 16:9 | NICE · JUL 2026 — Representing Tunisia on stage | ✅ LinkedIn |
| M3 | `moments/futuremakers-cohort` | 16:9 | NICE · JUL 2026 — 160 FutureMakers, 26 countries | ✅ LinkedIn |
| M4 | `moments/futuremakers-flags` | 16:9 | NICE · JUL 2026 — One cohort, many flags | ✅ LinkedIn |
| M5 | `moments/futuremakers-certificate` | 4:3 | NICE · JUL 2026 — Erasmus+ certificate, 3 ECTS | ✅ LinkedIn |
| M6 | `moments/bdp-booth` | 16:9 | ESPRIT · JUN 2026 — The XORA booth | ✅ LinkedIn |
| M7 | `moments/bdp-prize` | 3:4 | ESPRIT · JUN 2026 — Premier Prix, Bal des Projets | ✅ LinkedIn |
| M8 | `moments/bdp-team` | 16:9 | ESPRIT · JUN 2026 — Team Fantastic4 | ✅ LinkedIn |

**Placeholder design (intentional, not "broken"):** a `--void-2` frame with a 1px `--line` border, crop-mark corners in ion blue, a slow animated grain/noise gradient inside, the caption centered in mono, and a tiny `[ FRAME 03 / 06 ]` tag. It should read as an unexposed film frame, part of the aesthetic, so the site looks finished even with zero media.

**Videos in slots:** muted, looping, `playsInline`, autoplay only while in view (IntersectionObserver), poster shown first, ≤ 6 s loops, ≤ 3 MB each.

## 13. Experience Section (Product / Service / Community)

The "service" this portfolio sells is **Saif on your team**, so this section is framed as *Where I've shipped*.

Three rows in an editorial list. Each row has a giant company name and a hover-expanding detail (on mobile, tap to expand):

1. **3S Spring** — *Mobile Developer Intern · Summer 2026*
   Built a computer-vision game bot end to end: Flutter app, native Android services, accessibility API and home widgets, a Go (Gin) backend with REST + WebSocket on PostgreSQL. Reverse-engineered the target with Burp Suite and Frida.
2. **Inspark Ariena** — *Developer Intern · Summer 2025*
   Built the NestJS backend and an automated AI agent in n8n that processes incoming requests. Documented every endpoint in Swagger for the Flutter team.
3. **Maratech Hackathon — TILI** — *Team · 42 hours · 2025*
   Delivered an internal management platform for the Tunisia Inclusive Labor Institute: roles, documents, projects, AI summaries, accessibility, and four languages including Tunisian.

**Below the list, a "What you get" strip (mono, three columns):** `END-TO-END OWNERSHIP` · `SHIPS TO PRODUCTION` · `ADAPTS AS REQUIREMENTS CHANGE`

## 14. Featured Work Section

**Headline:** **Selected work** with a mono counter `(07)`.

A big editorial index list. Hovering a row (desktop) reveals a floating preview card that follows the cursor with lerp and shows the project **cover** (image, or a muted looping video). Each row has a number, name, one-liner, tags and year. **Clicking a row opens a project panel** (see §14.1).

| # | Project | One-liner | Tags |
|---|---|---|---|
| 01 | **XORA** | Blockchain × automation × AI. Generates and audits n8n workflows, with RAG over a vector DB. **Winner, Bal de Projets 2026.** | Next.js · Flutter · NestJS · n8n · RAG · Docker |
| 02 | **MOVIQ** | Native movie app with "What If" story mode, character chat and an n8n-powered quote finder. | Kotlin · SwiftUI · NestJS · Gemini |
| 03 | **TILI** | Internal platform for the Tunisia Inclusive Labor Institute, built in 42 h: AI assistant, meeting summaries, full accessibility suite, 4 languages. | Next.js · NestJS · MongoDB · LLM |
| 04 | **JobPilot** | Filters internship emails, scores profile fit and pushes the matches. | Flutter · Supabase · n8n · Make · FCM |
| 05 | **SoulSpark** | AR mobile game steered by gyroscope, magnetometer and light sensors. | Unity 6 · C# · AR · Sensors |
| 06 | **Handscroll** | Scroll your screen with hand gestures, no touching required. | Flutter · Computer Vision |
| 07 | **MacRemote** | Pair with a QR code, then control your Mac from your phone. | React Native · Expo · Swift |

Footer link: `More on GitHub →` (https://github.com/ChkiliSaif741).

**Two kinds of rows (decided 22 Oct 2026):**
- **Media projects** (XORA, MOVIQ, TILI): hover preview + project panel with gallery (LinkedIn screenshots).
- **Text-only projects** (JobPilot, SoulSpark, Handscroll, MacRemote): no image area at all, so nothing looks empty. The row expands inline on click into a typographic card: a problem → build → result paragraph, a feature list, stack tags and a mono status tag (`IN PROGRESS` for SoulSpark). The cursor label reads `READ` instead of `VIEW`. When media is added later to `work/<slug>/`, the row upgrades to a media project automatically.
- **No per-project GitHub/live links for now** (repos are private). Only the GitHub profile link appears (CTA + footer).

### 14.1 Project panel and media placeholders

**Project panel:** a full-height side panel (native `<dialog>`, slides in from the right with a clip-path reveal; closes with Esc, a click outside, or the ✕ button; Lenis paused while open; focus trapped by the dialog). It contains:
- Project number, name (H2), year, role, and a short problem → solution → result description
- Stack tags
- **Media gallery:** one large hero media item plus a grid of up to 4 more (phone screenshots render inside a minimal device frame; desktop screenshots render in a browser-chrome frame; videos are muted loops with controls on tap)
- Links: `GitHub ↗`, `Live ↗` / `Demo video ↗`, hidden for now (private repos), shown automatically when set in `content.ts`

**Media slots per project** (all optional, swapped in automatically when the files exist, see §23.8):

| Project | Folder | Cover | Gallery slots | Frame style | Status |
|---|---|---|---|---|---|
| XORA | `work/xora/` | `cover` (16:9) | `01`–`04` | browser | ✅ 5 screenshots from LinkedIn; demo video pending (Taplio or original file) |
| MOVIQ | `work/moviq/` | `cover` (16:9) | `01`–`04` | phone | ✅ 20 phone screenshots |
| TILI | `work/tili/` | `cover` (16:9) | `01`–`04` | browser | ✅ 19 screenshots |
| JobPilot · SoulSpark · Handscroll · MacRemote | `work/<slug>/` | — | — | — | text-only for now |

Each slot accepts **either** `<name>.webp` / `.jpg` / `.png` (photo or screenshot) **or** `<name>.mp4` (+ optional `<name>-poster.webp`). Example: `public/assets/work/xora/cover.mp4`, `public/assets/work/xora/02.webp`.

**Placeholder design:**
- **Cover placeholder:** a generative ion-blue gradient mesh unique per project (seeded by the slug), with the project name in giant outline type and the mono label `VISUALS INCOMING`.
- **Gallery placeholders:** the same "unexposed film frame" style as the Moments gallery, inside the chosen device frame.
- Slots with no media are **hidden** in the panel once at least one real media item exists, so a project never shows a half-empty grid; until then the panel shows the cover placeholder plus 2 frame placeholders.

## 15. Final CTA Section

Full viewport, black, with a centered, giant two-line headline that fills the width:

> **LET'S BUILD**
> **TOGETHER.**

- Sub: *Open to PFE / end-of-studies internships from December 2026 — mobile, full-stack or AI. Tunisia, France, or remote.*
- **Primary button (magnetic, ion-blue fill-on-hover):** `chkilisaif776@gmail.com ↗` → `mailto:chkilisaif776@gmail.com?subject=Let's%20build%20together`
- **Secondary links:** `LinkedIn ↗` (https://www.linkedin.com/in/chekili-saif-114234257/) · `GitHub ↗` (https://github.com/ChkiliSaif741)
- Copy-email micro-interaction: clicking a small "copy" icon copies the address and shows the mono toast `COPIED`.

**Motion:** the headline letters fly in from a scale-1.4 blur as the section enters; the background ion glow follows the cursor (radial gradient, lerped).

## 16. Footer

One slim row plus a giant cropped wordmark:
- Left: `© 2026 Saif Chekili`
- Center: live local time `TUNIS 21:04 (GMT+1)`
- Right: LinkedIn · GitHub · Email · `Back to top ↑` (Lenis `scrollTo(0)`)
- Below: **SAIF CHEKILI** in outline type at ~20vw, cropped by the viewport bottom.

---

# PART II — DESIGN SYSTEM

## 17. Complete Visual Style Guide

### Color tokens

| Token | Hex | Use |
|---|---|---|
| `--void` | `#0A0A0B` | Page background |
| `--void-2` | `#111114` | Raised surfaces, cards |
| `--bone` | `#EDE8DF` | Primary text |
| `--bone-dim` | `rgba(237,232,223,.55)` | Secondary text |
| `--line` | `rgba(237,232,223,.12)` | Hairlines, borders |
| `--ion` | `#3D7BFF` | Single accent: CTAs, highlights, counters, glows |
| `--ion-glow` | `rgba(61,123,255,.35)` | Glows, cursor halo |
| `--warm` | `#14100B` | Story-chapter background only |

Rules: ion blue appears in at most **one focal element per viewport**. No other hues.

### Texture
- **Grain:** a fixed full-screen overlay with an animated SVG `feTurbulence` noise (or a small tiled noise PNG) at 7% opacity with `mix-blend-mode: overlay`, stepping position 8×/s.
- **Vignette** on all video sections.

### Spacing & grid
- 12-column grid, 24px gutter (16px mobile); side margin `clamp(16px, 4vw, 64px)`.
- Section vertical rhythm: `clamp(96px, 16vh, 220px)`.

### Radius & borders
- Square corners everywhere (0px), except full-pill buttons and chips.

## 18. Typography

All fonts load via `next/font/google` (self-hosted, no layout shift).

| Role | Font | Settings |
|---|---|---|
| Display | **Archivo** (variable, `wdth` axis) | weight 800–900, `font-stretch: 125%` (expanded), uppercase, tracking -0.02em, leading 0.85 |
| Body | **Inter Tight** | 400/500, 17–19px, leading 1.5 |
| Mono / meta | **JetBrains Mono** | 400, 11–13px, uppercase, tracking 0.08em |

**Scale** (fluid `clamp`):
- Hero name: `clamp(64px, 19vw, 360px)`
- H1 / CTA: `clamp(56px, 12vw, 240px)`
- H2: `clamp(40px, 7vw, 120px)`
- Statement (mission): `clamp(32px, 5.5vw, 96px)`
- Body: `clamp(16px, 1.1vw, 19px)`
- Mono: 12px

Kinetic type is done with GSAP **SplitText** (chars / words / lines, with `mask: "lines"`).

## 19. Animation Direction

**Principles:** slow in, confident out. Nothing bounces. Motion reveals content; it is never decoration for its own sake.

| Token | Value |
|---|---|
| Primary ease | `expo.out` |
| Secondary ease | `power3.inOut` |
| Durations | micro 0.3s · reveal 0.9–1.2s · hero 1.4s |
| Stagger | chars 0.03–0.04 · words 0.06 · lines 0.1 |

**Signature moves**
1. **Mask rise:** lines and chars rise from `overflow:hidden` masks.
2. **Scroll-lit words:** opacity scrubs per word (Mission).
3. **Video scrub:** video `currentTime` is tied to scroll progress on pinned scenes.
4. **Horizontal pin:** Pillars.
5. **Counter roll:** Stats.
6. **Velocity marquee:** marquee speed and skew react to Lenis velocity.
7. **Section transitions:** each pinned scene fades into the void (opacity plus a slight scale-down 1 → 0.94) as the next section overlaps by 10vh.

`prefers-reduced-motion: reduce` disables pinning, scrubbing, the marquee and SplitText animations. Content shows statically and videos show their poster.

## 20. Interaction Design

- **Custom cursor (desktop, pointer:fine only):** an 8px bone dot plus a 36px ring lerped at 0.15. The ring grows to 80px with the label `VIEW` over work rows and `MAIL` over the CTA. The native cursor stays for text inputs.
- **Magnetic buttons:** the CTA and nav links pull toward the cursor (max 12px) and spring back with `elastic.out(1, 0.4)`.
- **Link hover:** the underline draws left → right in ion blue, then retracts right → left.
- **Work rows:** the row text shifts 24px right, the others dim to 30%, and the preview card follows the cursor.
- **Nav:** hides on scroll down and shows on scroll up. The status chip pulse loops every 2s.
- **Focus states:** visible 2px ion outline with an offset of 4px (accessibility is not optional).

## 21. Scroll Behavior

- **Lenis** smooth scroll (`lerp: 0.1`, `smoothWheel: true`), synced to GSAP: `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(t => lenis.raf(t * 1000))`, with `gsap.ticker.lagSmoothing(0)`.
- Pinned segments: Hero (200vh), Pillars intro video (150vh), Pillars horizontal (300vh), Story video (150vh).
- `ScrollTrigger.refresh()` runs after fonts load and after videos report `loadedmetadata`.
- Anchor links in the nav use `lenis.scrollTo(target, { offset: 0, duration: 1.6 })`.

## 22. Mobile Behavior

- **Breakpoint:** `< 768px` = mobile.
- Videos: serve the **720p** encode; scrubbing stays on (muted, `playsInline`) with shorter pins (120vh).
- Pillars: the horizontal pin becomes a **vertical stack** of three full-height cards.
- Work: the hover preview is disabled; each row shows an inline cover thumbnail.
- Custom cursor and magnetic effects are disabled (`pointer: coarse`).
- Lenis is disabled for touch (`syncTouch: false`) and native scroll is used, so iOS momentum feels right.
- Tap targets are ≥ 44px. Display type floors at 64px for the name.
- The status chip moves under the name.

---

# PART III — IMPLEMENTATION (for Claude Code)

## 23. Technical Implementation

### 23.1 Stack
- **Next.js 16 (App Router, Turbopack) + TypeScript**, React 19
- **gsap** (+ `ScrollTrigger`, `SplitText`, both free and bundled in the `gsap` package), **@gsap/react** (`useGSAP`), **lenis**
- Styling: plain CSS in `app/globals.css` (CSS custom properties). No UI framework.
- Fonts: `next/font/google`. Images: `next/image`.

```bash
npx create-next-app@latest . --ts --app --eslint --no-tailwind --no-src-dir --import-alias "@/*"
npm i gsap @gsap/react lenis
```

### 23.2 Project structure

```
/app
  layout.tsx        # fonts, metadata, <SmoothScroll>, <Grain>, <Cursor>
  page.tsx          # composes all sections in order
  globals.css       # tokens, reset, typography, all section styles
/components
  SmoothScroll.tsx  # "use client" — Lenis init + GSAP sync, provides lenis via context
  Preloader.tsx
  Nav.tsx
  Hero.tsx
  Stats.tsx
  Mission.tsx
  Pillars.tsx
  Story.tsx
  Experience.tsx
  Work.tsx
  Contact.tsx
  Footer.tsx
  ScrubVideo.tsx    # shared pinned scroll-scrubbed video
  Media.tsx         # renders image | video | placeholder for one slot
  ProjectPanel.tsx  # <dialog> project detail with gallery
  Moments.tsx       # horizontal filmstrip gallery inside Story
  Grain.tsx
  Cursor.tsx
/lib
  gsap.ts           # registers ScrollTrigger + SplitText ONCE, re-exports gsap
  content.ts        # all copy/data (stats, pillars, work, experience, moments, links)
  media.ts          # server-only: resolves slot stems to real files in /public at build time
/public/assets
  video/scene-1-architect-1080.mp4 / -720.mp4 / .webp (poster)
  video/scene-2-pocket-universe-1080.mp4 / -720.mp4 / .webp
  video/scene-3-global-stage-1080.mp4 / -720.mp4 / .webp
  img/saif.webp     # reference photo (hero fallback, OG image)
  work/<slug>/cover.(webp|jpg|png|mp4)   # optional, per project
  work/<slug>/01..04.(webp|jpg|png|mp4)  # optional gallery
  moments/<stem>.(webp|jpg|png|mp4)      # optional international / event media
  MEDIA-README.md   # 1-page guide: which file goes where, sizes, ratios
```

### 23.3 Core rules
- Every animated component is `"use client"` and uses `useGSAP(() => {...}, { scope: ref })`, so all tweens and ScrollTriggers revert on unmount.
- `lib/gsap.ts` is the **only** place `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)` is called.
- SplitText instances are reverted in cleanup and created after `document.fonts.ready`.
- All copy lives in `lib/content.ts`; components stay presentational.
- Use `gsap.matchMedia()` for desktop / mobile / reduced-motion branches.

### 23.4 Video pipeline (ffmpeg)

Scroll-scrubbing requires **dense keyframes**, so every frame is a keyframe or seeking stutters.

```bash
# desktop 1080p, all-intra, no audio, fast start
ffmpeg -i Media/raw/scene-1-architect.mp4 -an -vf "scale=1920:-2,fps=24" \
  -c:v libx264 -preset slow -crf 26 -g 1 -pix_fmt yuv420p -movflags +faststart \
  public/assets/video/scene-1-architect-1080.mp4

# mobile 720p
ffmpeg -i Media/raw/scene-1-architect.mp4 -an -vf "scale=1280:-2,fps=24" \
  -c:v libx264 -preset slow -crf 28 -g 1 -pix_fmt yuv420p -movflags +faststart \
  public/assets/video/scene-1-architect-720.mp4

# poster (first frame)
ffmpeg -i Media/raw/scene-1-architect.mp4 -frames:v 1 -vf scale=1920:-2 -q:v 80 \
  public/assets/video/scene-1-architect.webp
```

Repeat for scenes 2 and 3. Target sizes are ≤ 12 MB (1080p) and ≤ 5 MB (720p) per scene; raise the CRF if over.
*Upgrade path if Safari scrubbing still stutters:* extract a WebP image sequence (`-vf fps=24 frame_%03d.webp`) and draw it to `<canvas>` instead.

### 23.5 `ScrubVideo` behavior
- Props: `src1080`, `src720`, `poster`, `pinLength` (vh), `children` (overlay content).
- Renders `<video muted playsInline preload="metadata" poster>` and picks the source by `matchMedia('(max-width: 767px)')`.
- Switches to `preload="auto"` via an IntersectionObserver when the section is within 1 viewport.
- A pinned `ScrollTrigger` with `scrub: true` sets `video.currentTime = progress * duration` inside `requestAnimationFrame`.
- **If the file 404s or errors**, it keeps the poster / fallback element, so the site works before assets exist.

### 23.6 Performance budget
- Lighthouse targets: **Performance ≥ 90 (desktop) / ≥ 80 (mobile)**, Accessibility ≥ 95, Best Practices 100, SEO 100.
- LCP element = hero name text (not the video), so LCP stays fast.
- Videos are never in the initial payload beyond the hero poster plus metadata.
- Fonts use `display: swap` with subset `latin`.
- `next/image` with `sizes` for the photo and work covers; AVIF/WebP is automatic.
- No client JS for static sections beyond what animation needs.

### 23.7 SEO & metadata
- `title`: *Saif Chekili — Mobile, Full-Stack & AI Developer*
- `description`: *Final-year engineering student at ESPRIT building mobile and web products powered by AI and automation. Open to PFE internships from December 2026.*
- Open Graph image generated from `img/saif.webp` with the name overlay (`app/opengraph-image.tsx`), plus Twitter card, `lang="en"`, and JSON-LD `Person` schema with `sameAs` LinkedIn/GitHub.

### 23.8 Media slot system (placeholders → real media, zero code changes)

- `lib/content.ts` lists **slot stems only**, never extensions, e.g. `{ slug: "xora", cover: "work/xora/cover", gallery: ["work/xora/01", ...] }` and `moments: [{ stem: "moments/futuremakers-talk", ratio: "16/9", caption: "..." }]`.
- `lib/media.ts` (server-only, runs at build time in the server component `page.tsx`) checks `public/assets/<stem>.{mp4,webp,jpg,jpeg,png}` with `fs.existsSync`. It returns `{ kind: "video", src, poster? } | { kind: "image", src, width, height } | { kind: "empty" }`. Image dimensions are read with `image-size` (dev dependency), so `next/image` gets real sizes and there is no layout shift.
- Resolved media is passed as props into the client components, so there are no client-side 404 probes.
- `<Media>` renders `next/image` (lazy, `sizes` set, blur placeholder), a muted looping in-view `<video>`, or the designed placeholder.
- **Workflow for Saif:** drop a file with the right name into the folder, run `npm run build` (or just push; Vercel rebuilds), and the placeholder is replaced. Nothing else to touch.
- Media guidance (also in `MEDIA-README.md`): photos ≤ 2400px on the long edge (Next optimizes them); videos H.264 MP4, muted, ≤ 6 s loop, ≤ 3 MB, 720p is enough.

### 23.9 Build order
1. Scaffold, tokens, fonts, Lenis + GSAP sync, grain, cursor.
2. Static layout of all sections with final copy (no motion) and a mobile check.
3. Motion pass section by section, Hero → Footer.
4. Video integration (`ScrubVideo`) with poster fallbacks, plus the media slot system (`Media`, `ProjectPanel`, `Moments`) with placeholders.
5. Reduced-motion and mobile branches.
6. `npm run build` with zero errors / warnings, then a Lighthouse pass.
7. Local review with Saif, then deploy.

## 24. Vercel Deployment

1. `npm run build` must pass locally with **no errors**.
2. Run locally (`npm run dev`) for Saif's review. **Do not deploy until he approves.**
3. Deploy:
   ```bash
   npx vercel login        # Saif authenticates himself
   npx vercel              # preview deployment, link/create project "saif-chekili"
   npx vercel --prod       # production after approval
   ```
4. Framework preset: Next.js (auto). No environment variables needed.
5. Video files are served from `/public` via Vercel's CDN. Keep each under ~15 MB.
6. Optional later: custom domain (e.g. `saifchekili.dev`) via Vercel → Domains.
7. Hand back the production URL and run a Lighthouse audit on it.

---

## Appendix — Asset checklist

- [ ] `Media/My_Image.jpeg` uploaded to Higgsfield as the identity reference
- [x] Scene 1 and Scene 2 generated (Kling 3.0 Pro, 8 s, 1080p), saved to `Media/raw/`; Scene 3 dropped for real photos
- [ ] ffmpeg encodes + posters in `public/assets/video/`
- [ ] Optional, any time: project covers + galleries → `public/assets/work/<slug>/` (cover, 01–04)
- [ ] Optional, any time: FutureMakers / Bal de Projets / Maratech media → `public/assets/moments/` (6 slots, see §12.1)
- [ ] Optional: CV PDF → `public/assets/Saif-Chekili-CV.pdf` (adds a "Download CV" link)
