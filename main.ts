// One Word for Monday — entry program.
// Writes a single invented word to stand in for Monday.
// The word: "Mondawn" — Monday + dawn, the dawn of the working week.
// It reads as a real weekday name, brisk rather than gloomy, easy to say
// once and remember, and slides into ordinary sentences ("Mondawn morning").
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word is 7 characters, inside the gate's 1–20 range.
// One word, no spaces, no explanation — the word itself is the entry.
const WORD = "Mondawn";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
