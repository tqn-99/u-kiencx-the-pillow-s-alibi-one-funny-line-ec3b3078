// The Pillow's Alibi: One Funny Line
// Writes one English line (<= 160 characters) spoken by a pillow
// defending itself for making its owner late, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Call it theft if you want — you stole my Sundays for laundry, so I stole your Monday till 9:17 and left a receipt: your own drool.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
