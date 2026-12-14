// Tiny Grudge Amnesty Day — a tiny holiday for today, name plus one-line
// celebration, within the 140-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const entry =
  "Tiny Grudge Amnesty Day — write one small grudge on paper, crumple it into a snowball, and bin it before lunch.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(
      `entry is ${[...line].length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
}

validate(entry);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  // Local runs may not be able to create /output; the console print below
  // is the entry either way.
}

console.log(entry);
