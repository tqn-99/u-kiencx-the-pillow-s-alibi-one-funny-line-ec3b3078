// The Pillow's Alibi: One Funny Line
// Writes one English line (<= 160 characters) spoken by a pillow
// defending itself for making its owner late, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I wasn't trapping you, Greg; I was negotiating — your boss got you at 9:17, I got Sundays off and my good pillowcase back from the dryer.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
