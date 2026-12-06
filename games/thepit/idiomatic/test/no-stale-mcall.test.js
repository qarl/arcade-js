// SPDX-License-Identifier: GPL-3.0-only
//
// Dissolve invariant: NO idiomatic routine may m.call() an address already decompiled in idiomatic/.
// A stale m.call and a direct call are memory-equivalent, so only this cross-file lint catches it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const IDIR = join(dirname(fileURLToPath(import.meta.url)), "..");

// ALLOWLIST: never-returning forever-loop m.call boundaries (main loop 0x0348, round init 0x031a,
// reset/entry 0x01f9, credit-screen hold 0x021c). A direct call there would spin the caller's
// equivalence test forever; the harness stubs the target through the registry, which needs m.call.
const FOREVER_LOOP_BOUNDARIES = new Map([
  ["initRoundAndEnterMainLoop.js", new Set([0x0348])], // -> mainLoop
  ["enterPlayMode.js", new Set([0x031a])], // -> round init (falls into mainLoop)
  ["advanceToNextLevel.js", new Set([0x031a])], // -> round init (falls into mainLoop)
  ["setUpRoundAndHoldIntro.js", new Set([0x031a])], // -> round init (falls into mainLoop)
  ["resetStateAndShowSetup.js", new Set([0x01f9])], // -> reset/entry handler (re-enters play, forever)
  ["submitHighScoresAndReset.js", new Set([0x01f9])], // -> reset/entry handler (forever)
  ["rearmMachineAndBranchOnCredits.js", new Set([0x021c])], // -> credit-screen hold (displays forever)
]);

test("no idiomatic routine m.call()s an already-decompiled callee (dissolve invariant)", () => {
  const files = readdirSync(IDIR).filter((f) => f.endsWith(".js") && f !== "names.js");
  // "Decompiled" IFF an equivalence-<addr>.test.js exists (a source scan false-positives on prose).
  const decompiled = new Set();
  for (const t of readdirSync(join(IDIR, "test"))) {
    const m = t.match(/^equivalence-([0-9a-f]{4})\.test\.js$/);
    if (m) decompiled.add(parseInt(m[1], 16));
  }
  const leaks = [];
  for (const f of files) {
    const src = readFileSync(join(IDIR, f), "utf8");
    // Resolve file-local `const NAME = 0x....;` aliases first, so a const-aliased target is caught too.
    const constAlias = new Map();
    for (const c of src.matchAll(/\bconst\s+([A-Za-z_$][\w$]*)\s*=\s*0x([0-9a-f]{2,4})\b/gi)) {
      constAlias.set(c[1], parseInt(c[2], 16));
    }
    for (const mm of src.matchAll(/m\.call\(\s*(0x[0-9a-f]{2,4}|[A-Za-z_$][\w$]*)/gi)) {
      const tok = mm[1];
      const addr = /^0x/i.test(tok) ? parseInt(tok, 16) : constAlias.get(tok);
      if (addr === undefined) continue; // unresolved identifier: cannot prove it targets a decompiled callee
      if (!decompiled.has(addr)) continue;
      // Skip documented never-returning forever-loop boundaries (see FOREVER_LOOP_BOUNDARIES).
      if (FOREVER_LOOP_BOUNDARIES.get(f)?.has(addr)) continue;
      const via = /^0x/i.test(tok) ? "" : ` (via const ${tok})`;
      leaks.push(`${f} -> 0x${addr.toString(16)}${via} (decompiled: equivalence-${addr.toString(16)}.test.js exists)`);
    }
  }
  assert.equal(
    leaks.length,
    0,
    `${leaks.length} stale m.call(s) to already-decompiled callees -- dissolve them to direct idiomatic calls:\n  ${leaks.join("\n  ")}`,
  );
});
