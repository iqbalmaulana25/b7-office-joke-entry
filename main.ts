// Make the AI Judge Laugh
// Writes one joke about office life (1..200 characters) to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The joke: a meeting about meetings. True to office life, one breath,
// and the turn lands on the recursion — the fix for a long standup is an
// even longer meeting about standups.
const line =
  "Our fifteen-minute standup ran long, so we booked a two-hour meeting to figure out why our standups never end on time.";

// Gate guard: the scorer only accepts a single line of 1..200 characters
// (counted with the trailing newline this program writes).
function gateCheck(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (text.trim().length === 0 || text.length + 1 > 200) {
    throw new Error(`entry line breaks the gate: ${text.length} characters`);
  }
}

gateCheck(line);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
