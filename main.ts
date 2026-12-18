// One Line: The Funniest Excuse for Being Late to Work — entry writer.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks). Deterministic: no network, no randomness,
// no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — wrong identical office, half of Accounting's standup, and I left with two action items.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-140 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (/[\r\n]/.test(text)) throw new Error("gate: entry must be one line");
  // The joke needs all three beats: wrong office, their standup, and the
  // action items the speaker somehow acquired there.
  const required = [
    "Sorry I'm late",
    "wrong identical office",
    "half of Accounting's standup",
    "two action items",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
