import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "media");

/** The public address of a file dropped into public/media, whatever its type, or null if it isn't there yet. */
function find(name: string, types: string[]): string | null {
  const type = types.find((t) => existsSync(path.join(DIR, `${name}.${t}`)));
  return type ? `/media/${name}.${type}` : null;
}

export const photo = (name: string) => find(name, ["avif", "webp", "jpg", "jpeg", "png"]);
export const video = (name: string) => find(name, ["mp4", "webm"]);
export const logo = (name: string) => find(name, ["svg", "png", "webp", "jpg", "jpeg"]);
