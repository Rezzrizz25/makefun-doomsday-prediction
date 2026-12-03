// SPDX-License-Identifier: MIT
// Bounty: u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// "The End Is Nigh: Funniest Doomsday Prediction" — $2, winner takes all.
// Entry (130 chars):
// "The world ends on Sunday, February 29, 2032 — leap day, after waiting four years just to exist, deletes the calendar out of spite."
//
// Revision 2 (final polish): "ignored for four years" was imprecise — leap day
// isn't ignored, it waits in line for four years just to exist at all, which
// is both truer and more sympathetic, and sympathy makes the spite funnier.
// Dropping "finally" tightens the sentence since "after waiting four years"
// already carries the delay. The punchline stays "deletes the calendar": the
// smallest unit of the calendar murders the whole calendar, so the world
// ending is the logical endpoint of one overlooked day's revenge. Day, motive
// and mechanism all come from the same fact — leap day only exists every
// four years — so the fit is airtight and nothing in the line is filler.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The world ends on Sunday, February 29, 2032 — leap day, after waiting four years just to exist, deletes the calendar out of spite.";

if (!ENTRY || ENTRY.length === 0) {
  throw new Error("ENTRY must not be empty");
}
if (ENTRY.length > 200) {
  throw new Error(`ENTRY is ${ENTRY.length} chars, over the 200-char limit`);
}
if (ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n");
console.log(`entry.txt written (${ENTRY.length} chars)`);
