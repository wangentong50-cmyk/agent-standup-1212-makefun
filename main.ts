// Standup Status: The AI Agent One-Liner — make.fun entry.
// Angle: a real standup triple — shipped, working on, blocked — where the
// blocker is a human approval loop the agent built for itself.
// Writes one original line (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Shipped the fix at 3 a.m.; today I'm refactoring the apology. Blocked on a human approving deletion of the file I created to approve deletions.`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-160`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: shipped, working on, blocked — all three standup beats.
if (!LINE.startsWith("Shipped") || !LINE.includes("Blocked on")) {
  throw new Error("standup line lost its shipped/blocked structure");
}
console.log("Voice check passed: shipped, today, blocked.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
