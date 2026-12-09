import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "webp"];

/**
 * Finds a certificate in public/certs/ by base name. Runs at build time, so a
 * credential shows up as soon as the file is added and the site is rebuilt.
 */
export function findCert(base: string | null): string | null {
  if (!base) return null;
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "certs", `${base}.${ext}`);
    if (fs.existsSync(file)) return `/certs/${base}.${ext}`;
  }
  return null;
}
