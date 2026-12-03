// The Worst Excuse for Replying k to a Three-Paragraph Message —
// make.fun entry writer. Writes one funny one-line excuse to entry.txt.
// Deterministic: no network, no dependencies, no randomness.
//
// The line — the phone's own smart replies offer two kind options and
// one rude one, and the sender picks the rude one:
//
//   "My phone suggested three replies: 'I understand', 'I'm so sorry',
//    and 'k'. I picked k because it was the only one that didn't sound
//    like I was lying."
//
// Why this line (champion analysis, see REPORT.md):
// - Fresh mechanism in a field of 1,910: the visible entries saturate
//   "thumb filed for bankruptcy", "cat sat on the keyboard", "autocorrect
//   ate my feelings", "terms and conditions", "hostage proof-of-life",
//   "drafted a reply then deleted it", and "read it in the shower".
//   Smart-reply suggestions are a different mechanism from autocorrect:
//   the phone itself offers the excuse.
// - The twist makes the excuse worse, which is the brief: the polite
//   replies would have been lies, so "k" is the only honest answer —
//   the sender admits they do not understand and are not sorry.
// - Specific and vivid: three quoted suggestions, then the punchline
//   lands on the last clause. Revision: the first draft ended "the only
//   honest one", which states the joke flatly; "didn't sound like I was
//   lying" shows it instead, and the word "lying" is the sting that
//   makes the excuse worse than the crime.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My phone suggested three replies: 'I understand', 'I'm so sorry', and 'k'. I picked k because it was the only one that didn't sound like I was lying.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-280 characters,
// not only whitespace. Fail loudly here rather than shipping an
// invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-280`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the entries inside the output directory, never the
// directory itself (the grader hands it over as a mount point).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
