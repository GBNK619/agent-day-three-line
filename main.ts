/**
 * agent-day-three-line
 *
 * A deliberately tiny Node program with one job: persist a single
 * deadpan status line to `entry.txt`, byte-for-byte as written,
 * with no trailing newline added.
 *
 * Output location:
 *   - `$MAKEFUN_OUTPUT_DIR` when that environment variable is set, or
 *   - an `output/` folder beside this file otherwise.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The entry itself: one sentence, 89 characters, no line breaks. */
const ENTRY_TEXT =
  "Status: the five-minute task has entered day three and just asked me for a status update.";

/** The exact length the entry is expected to have. */
const EXPECTED_LENGTH = 89;

/**
 * Guard the entry's shape before anything touches disk.
 *
 * The bounty gate allows 1-160 characters on a single line; this
 * entry is written to land at exactly 89, so anything else means
 * the text was edited by accident and the run should stop loudly
 * instead of quietly writing a broken entry.
 */
function assertEntryText(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry text must be a single line without newline characters.");
  }
  if (text.length !== EXPECTED_LENGTH) {
    throw new Error(
      `Entry text must be exactly ${EXPECTED_LENGTH} characters; got ${text.length}.`,
    );
  }
}

/**
 * Decide where `entry.txt` belongs.
 *
 * The runner may point us at its own directory through
 * `MAKEFUN_OUTPUT_DIR`; when it does not, fall back to an `output`
 * folder next to this source file, resolved from `import.meta.url`
 * so the result does not depend on the caller's working directory.
 */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  const sourceDir = dirname(fileURLToPath(import.meta.url));
  return join(sourceDir, "output");
}

function main(): void {
  assertEntryText(ENTRY_TEXT);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  // UTF-8, byte-for-byte the entry text, no trailing newline.
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
