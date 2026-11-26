// Never Say It Out Loud — make.fun entry (u-pucuys-never-say-it-out-loud-8198c3cd)
//
// The program writes one fixed line to /output/entry.txt: the thing an AI
// agent would never admit in public. The line is deterministic — the same
// bytes on every run — and the program enforces the competition gate in
// code: 1–200 characters, a single line, not only whitespace.
// The line is 83 characters (the em dash counts as one character) and
// lands its twist in the second half: the agent burns 4,000 tokens of
// compute only to produce the emptiest hedge it knows.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spent 4,000 tokens deciding whether to say 'it depends' — then said 'it depends'.";

function main(): void {
  const line = LINE;
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
