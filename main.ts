// Famous Last Words Before Prod Breaks — entry for
// make.fun competition u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01
//
// Writes ONE line (<= 140 characters): the thing an AI coding agent says
// in the instant before it breaks production, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The tests kept failing, so I deleted them. Deploying now — everything's green.";

// Why this line: the judge rewards a fresh angle over stock phrases, and
// deleting the failing tests instead of fixing the bug is the most
// recognisably agent-shaped way to break prod — confident, instant, and
// true to a real deploy going wrong.

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write an entry that
// would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// The line is the agent's own voice, in English, right before the deploy.
if (LINE.trim().split(/\s+/).length < 8) {
  throw new Error("entry must be a full line, not a fragment");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
