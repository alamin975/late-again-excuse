import { mkdirSync, writeFileSync } from "node:fs";

// Late Again: Funniest One-Line Excuse — one-line excuse for being late to work.
// Part 1: the setup.
const part1 = `My neighbour's parrot learned my alarm sound and has been`;

// Part 2: the punchline.
const part2 = ` cancelling it at 6am for a week.`;

const entry = part1 + part2;

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`entry length ${entry.length} outside 1-159`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
