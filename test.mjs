// TDD-lite checks for the Texts From Your Future Self entry.
// Gate (competition.yaml): /output/entry.txt is UTF-8 text of 1 to 200
// characters, not only white space.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = dirname(fileURLToPath(import.meta.url));
const mainTs = join(entryDir, "main.ts");

function runOnce() {
  const outDir = mkdtempSync(join(tmpdir(), "future-self-"));
  try {
    execFileSync("node", [mainTs], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
      stdio: "pipe",
    });
    return readFileSync(join(outDir, "entry.txt"), "utf8");
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}

test("entry.txt is 1-200 characters and not only whitespace", () => {
  const text = runOnce();
  assert.ok(text.length >= 1, "entry must not be empty");
  assert.ok(text.length <= 200, `entry is ${text.length} chars, over 200`);
  assert.ok(text.trim().length > 0, "entry must not be only whitespace");
});

test("entry is deterministic: two runs produce identical bytes", () => {
  assert.equal(runOnce(), runOnce());
});

test("main.ts imports only the Node standard library", () => {
  const src = readFileSync(mainTs, "utf8");
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
  assert.ok(imports.length > 0, "expected at least one import");
  for (const mod of imports) {
    assert.ok(mod.startsWith("node:"), `non-stdlib import: ${mod}`);
  }
});
