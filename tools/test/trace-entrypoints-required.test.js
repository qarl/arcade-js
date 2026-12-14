// SPDX-License-Identifier: GPL-3.0-only
// tools/trace.py and tools/verify_decoder.py take no default game: trace.py needs --entrypoints or an
// explicit --no-entrypoints, verify_decoder.py needs --entrypoints, and a named entrypoints file that does
// not exist is an error, not "no seeds".
// Pooyan's page was once traced with Donkey Kong's entry points through such a default. No ROM needed:
// every refusal happens before a ROM is opened.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const run = (tool, args) => spawnSync("python3", [join(REPO, "tools", tool), ...args], { cwd: REPO, encoding: "utf8" });

test("trace.py refuses to run without --rom and --out", () => {
  const r = run("trace.py", []);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /--rom and --out required/);
});

test("trace.py refuses to run without --entrypoints or --no-entrypoints", () => {
  const r = run("trace.py", ["--rom", "no-such.bin", "--out", "no-such-dir"]);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /--entrypoints .* or --no-entrypoints/);
});

test("trace.py rejects a named entrypoints file that does not exist", () => {
  const r = run("trace.py", ["--rom", "no-such.bin", "--out", "no-such-dir", "--entrypoints", "games/no-such-game/entrypoints.json"]);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /entrypoints file not found/);
});

test("verify_decoder.py requires --entrypoints and rejects a missing file", () => {
  const none = run("verify_decoder.py", ["--rom", "no-such.bin", "--blocks", "no-such.def"]);
  assert.notEqual(none.status, 0);
  assert.match(none.stderr, /--entrypoints/);
  const missing = run("verify_decoder.py", ["--rom", "no-such.bin", "--blocks", "no-such.def", "--entrypoints", "games/no-such-game/entrypoints.json"]);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /entrypoints file not found/);
});
