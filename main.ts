// What You'd Do With Your Last $100 — R1 entry.
// Writes a single line (<=280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'd buy $100 of my neighbour's tamales and sell them at the office for $2 each — my last hundred shouldn't be spent, it should clock in for one more shift.";

if (entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
