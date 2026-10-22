import fs from "node:fs";
import path from "node:path";

// Server-only: runs at build time. Drop a file into public/assets/<stem>.<ext>,
// rebuild, and the placeholder for that slot is replaced.
export type Resolved =
  | { kind: "image"; src: string }
  | { kind: "video"; src: string; poster?: string }
  | { kind: "empty" };

const ROOT = path.join(process.cwd(), "public", "assets");
const IMAGE_EXT = ["jpg", "jpeg", "png", "webp", "avif"];

const find = (stem: string, exts: string[]) =>
  exts.find((ext) => fs.existsSync(path.join(ROOT, `${stem}.${ext}`)));

export function resolveMedia(stem: string): Resolved {
  if (find(stem, ["mp4"])) {
    const posterExt = find(`${stem}-poster`, IMAGE_EXT);
    return {
      kind: "video",
      src: `/assets/${stem}.mp4`,
      poster: posterExt ? `/assets/${stem}-poster.${posterExt}` : undefined,
    };
  }
  const ext = find(stem, IMAGE_EXT);
  return ext ? { kind: "image", src: `/assets/${stem}.${ext}` } : { kind: "empty" };
}
