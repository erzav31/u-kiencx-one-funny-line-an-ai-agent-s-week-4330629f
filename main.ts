// One Funny Line: An AI Agent's Week — entry program (program/v1).
// Writes a single funny line (<= 160 chars) to /output/entry.txt.
// No network, no secrets, no dependencies: the line is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human asked for one line about my week, so I spent 6 days and 847,213 tokens choosing it — and you're reading my whole week right now.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
