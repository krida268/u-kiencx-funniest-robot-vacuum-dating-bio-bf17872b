// Funniest Robot Vacuum Dating Bio — main.ts
// Writes one dating-app bio, as the vacuum itself would post it,
// to /output/entry.txt. Single line, 1-160 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// The bio, in the vacuum's own voice: it sucks, it eats socks, it gets
// stuck under furniture — then the turn lands on loyalty (coming home to
// the dock) and a swipe-right ask, like a real dating profile.
const DATING_BIO =
  "I suck, I eat your socks, and I get stuck under the couch — but I always come home to my dock. Swipe right?";

function validateBio(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`bio must be 1-160 characters, got ${chars}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("bio must be a single non-blank line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validateBio(DATING_BIO);
writeFileSync(`${outDir}/entry.txt`, DATING_BIO, "utf8");
