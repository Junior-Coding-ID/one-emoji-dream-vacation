// One Emoji, One Dream Vacation — make.fun entry
// Entry: a single emoji, U+1F309 BRIDGE AT NIGHT (🌉).
// Written fresh for this competition; no code copied from any other repo.
//
// The entry is written as the Unicode escape '\u{1F309}' so there is no
// ambiguity about which character is produced. The output file must contain
// exactly that one character: 4 bytes UTF-8 (F0 9F 8C 89), no trailing
// newline, no variation selector.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1F309}"; // BRIDGE AT NIGHT

// The output directory comes from the environment only, never from the
// current working directory, so the grader can point it anywhere.
const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Create the output directory (recursive, so nested paths work too).
mkdirSync(outDir, { recursive: true });

// Write exactly one character, no trailing newline.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, EMOJI, "utf8");

// Self-check: read the file back and refuse to succeed unless it is
// byte-for-byte the single intended character. Both the string content
// and the exact UTF-8 byte length are verified, so a stray newline,
// variation selector, or extra character fails loudly instead of
// silently producing a wrong entry.
const written = readFileSync(entryPath, "utf8");
if (written !== EMOJI || Buffer.byteLength(written, "utf8") !== 4) {
  throw new Error(
    `entry.txt mismatch: expected exactly U+1F309 (4 bytes), got ${JSON.stringify(written)}`,
  );
}

console.log(
  `Wrote ${entryPath}: ${written} (U+1F309, ${Buffer.byteLength(written, "utf8")} bytes)`,
);
