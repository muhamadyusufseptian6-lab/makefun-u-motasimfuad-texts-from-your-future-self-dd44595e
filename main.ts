// Texts From Your Future Self — make.fun entry (program/v1, Node 22).
// Writes one funny text message from the writer's future self to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, stdlib-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: a warning from 2031 about a "quick" IKEA shelf — specific
// numbers (4 hours, 2 arguments), escalation across beats, and the twist
// lands in the last line: the matching one is already ordered.
const ENTRY_TEXT =
  "It's 2031. That 'quick' IKEA shelf took 4 hours and 2 arguments. " +
  "It's still crooked. You just ordered the matching one. Stop. — Future You";

// Repo dir resolved from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
