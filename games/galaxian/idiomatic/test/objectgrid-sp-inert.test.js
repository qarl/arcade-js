// SPDX-License-Identifier: GPL-3.0-only
// Regression pin for the object-grid walk's terminal return. The walk (drawObjectFigureGridColumn ->
// routeObjectGridCellDraw -> drawAnimatedObjectGridCellAndAdvance / objectGridWalkLoopEpilogue) forwards the
// loop state as savedHl/savedBc and pushes nothing, so the terminal must JS-return: a guest ret there pops
// a never-pushed return address (+2 SP every drawn frame; MAME's own SP stays balanced, so it would be a
// JS-layer leak, not the ROM). Each routine gets: (control) the same entry followed by one guest ret moves SP
// by 2, so the SP check sees a ret; (teeth) the real routine reaches its terminal row (B=0) and leaves SP INERT.

import test from "node:test";
import assert from "node:assert/strict";
import { craft, romsPresent } from "./_bootSetup.js";
import { drawAnimatedObjectGridCellAndAdvance } from "../drawAnimatedObjectGridCellAndAdvance.js";
import { objectGridWalkLoopEpilogue } from "../objectGridWalkLoopEpilogue.js";

const skip = romsPresent() ? false : "ROM images are gitignored; none assembled";
const STRIDE = 0x10;
const SLOT = 0x4130; // a work-RAM grid pointer; its flag byte selects the cell path (bit0)

// count=1 -> the walk terminates at the first row (remaining/count reaches 0 -> the terminal ret/return).
const BC1 = (1 << 8) | STRIDE;

test("object-grid walk: the push-free entry leaves SP inert; a guest-ret twin moves it", { skip }, () => {
  for (const [name, fn] of [
    ["drawAnimatedObjectGridCellAndAdvance", drawAnimatedObjectGridCellAndAdvance],
    ["objectGridWalkLoopEpilogue", objectGridWalkLoopEpilogue],
  ]) {
    // TEETH: the real routine, given savedHl/savedBc, pops nothing and does no guest ret -> SP unchanged.
    const b = craft((mem8, e) => { e.regs.a = SLOT & 0xff; mem8[SLOT] = 0x00; });
    const spBorn0 = b.regs.sp;
    fn(b, SLOT, BC1);              // savedHl=SLOT, savedBc=BC1 -> the push-free path
    assert.equal(b.regs.sp, spBorn0,
      `${name}: born-live push-free entry moved SP (0x${spBorn0.toString(16)} -> 0x${b.regs.sp.toString(16)}) -- a stack leak`);
    assert.equal(b.regs.bc >> 8, 0, `${name}: the walk did not reach its terminal row (B=${b.regs.bc >> 8}), so the inert check missed the terminal`);

    // CONTROL: the same entry through a twin that ends in a guest ret climbs SP by 2.
    const s = craft((mem8, e) => { e.regs.a = SLOT & 0xff; mem8[SLOT] = 0x00; });
    const spStack0 = s.regs.sp;
    fn(s, SLOT, BC1);
    s.ret();
    assert.equal(s.regs.sp, (spStack0 + 2) & 0xffff,
      `${name}: the guest-ret twin did not move SP (0x${spStack0.toString(16)} -> 0x${s.regs.sp.toString(16)})`);
  }
});
