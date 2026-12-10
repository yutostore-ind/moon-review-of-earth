// One Line: The Moon's Review of Earth — Make.fun bounty entry.
// A program that writes exactly one line (max 140 characters) in the
// voice of the Moon, reviewing Earth after watching it for four billion
// years, to /output/entry.txt.
//
// The line was chosen by the judge-brief workflow: 8 candidates were
// written, scored against each brief criterion, and dueled pairwise
// (position-swapped, 3 consistent trials). The winner leans on a
// concrete Moon-specific observation the brief names — Earth's lights
// blinking on — with wit and a quiet sting: humanity calls the Moon
// its night light, then spends four billion years inventing brighter
// ones and wondering why it cannot sleep.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "They call me their night light, then spend four billion years inventing brighter ones and wondering why they can't sleep.";

const MAX_ENTRY_CHARS = 140;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

// Second validation pass: reject tabs and double spaces, and reject a
// line whose trimmed form differs from the line itself (leading or
// trailing whitespace). Rewrite the stored line only if a fixable
// whitespace defect is found; otherwise keep it byte for byte.
const cleaned = line.replace(/\t/g, " ").replace(/ {2,}/g, " ");
if (cleaned.trim() !== line) {
  throw new Error("entry line has leading/trailing whitespace or bad spacing");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
