# Adding media later

The site resolves media **at build time**. Drop a file with the right name into `public/assets/`,
run `npm run build` (or push / redeploy on Vercel), and the placeholder for that slot is replaced.
No code changes needed.

## Projects — `public/assets/work/<slug>/`
| File | What |
|---|---|
| `cover.jpg` / `.png` / `.webp` | 16:9 hero shot (hover preview + panel top) |
| `cover.mp4` (+ `cover-poster.jpg`) | short muted loop instead of a still (≤ 6 s, ≤ 3 MB) |
| `01`–`04` (`.jpg/.png/.webp/.mp4`) | gallery. Raw screenshots, no device frames — the site adds them |

Slugs: `xora` ✅ · `moviq` ✅ · `tili` ✅ · `jobpilot` · `soulspark` · `handscroll` · `macremote`

Text-only projects (JobPilot, SoulSpark, Handscroll, MacRemote) **upgrade automatically**
to a hover preview + project panel as soon as any file exists in their folder.

**XORA demo video:** save it as `public/assets/work/xora/cover.mp4` — `cover-poster.jpg`
(the Bal des Projets title card) is already there as its poster.

## Moments — `public/assets/moments/`
Already filled from LinkedIn. Replace any file with a higher-resolution original
(same name) for sharper photos. To add/remove slots, edit `moments` in `lib/content.ts`.

## Before exporting
Blur API keys, tokens, `.env` values and other people's personal data in screenshots.

## Links
Per-project GitHub / live links are hidden (private repos). Add them later in
`lib/content.ts` → `projects[].links: [{ label: "GitHub", href: "…" }]`.
