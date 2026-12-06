// SPDX-License-Identifier: GPL-3.0-only
import { test } from "node:test";
import assert from "node:assert/strict";
import { deadStackBelow, firstStackWindowWrite, firstStateDiff } from "../equivalence.js";

const SCRATCH = { lo: 0x10, hi: 0x20 };

test("deadStackBelow skips only scratch below the live floor", () => {
  const dead = deadStackBelow(SCRATCH, 0x18);
  assert.deepEqual([0x0f, 0x10, 0x17, 0x18, 0x1f, 0x20, null].map(dead), [false, true, true, false, false, false, false]);
  assert.equal(deadStackBelow(SCRATCH, 0x30)(0x1f), true, "a floor above the window caps at its top");
  assert.equal(deadStackBelow(SCRATCH, 0x08)(0x10), false, "a floor below the window excludes nothing");
});

test("teeth: a write into the caller's frame is a diff, a push below it is not", () => {
  const at = (i) => i;
  const a = new Uint8Array(0x30), push = a.slice(), frame = a.slice();
  push[0x16] = 1;
  frame[0x1a] = 1;
  const dead = deadStackBelow(SCRATCH, 0x18);
  assert.equal(firstStateDiff(a, push, at, dead), null);
  assert.equal(firstStateDiff(a, frame, at, dead).addr, 0x1a);
});

test("firstStackWindowWrite hears any window byte off its power-on value, and nothing outside", () => {
  const addr = (o) => o; // identity layout: offset == address
  const powerOn = new Uint8Array(0x30);
  const win = { lo: 0x10, hi: 0x20 };
  const frame = (a, v) => { const d = Uint8Array.from(powerOn); if (a != null) d[a] = v; return d; };
  assert.equal(firstStackWindowWrite([frame(), frame(0x0f, 1), frame(0x20, 1)], powerOn, addr, win), null);
  assert.deepEqual(firstStackWindowWrite([frame(), frame(0x1f, 7)], powerOn, addr, win), { frame: 1, addr: 0x1f, was: 0, now: 7 });
  assert.deepEqual(firstStackWindowWrite([frame(0x10, 1)], powerOn, addr, win), { frame: 0, addr: 0x10, was: 0, now: 1 });
  assert.throws(() => firstStackWindowWrite([], powerOn, addr, { lo: 0x28, hi: 0x38 }), /not wholly in the dumped state/);
});
