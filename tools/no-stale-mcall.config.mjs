// SPDX-License-Identifier: GPL-3.0-only

/**
 * SPINE: the coroutine-generator spine files, which carry no equivalence-<addr> gate by design (the
 * coroutine and pixel gates subsume it; docs/integration-testing.md). A layer of only spine files
 * names no decompiled address; they are exempt from SEEDING the set but still scanned for leaks.
 */
export const SPINE = {
  frogger: ["drainForegroundThenYieldEachVblank.js", "endForegroundPassAtPaceTail.js"],
};

export const ALLOWED = {
  thepit: {
    "initRoundAndEnterMainLoop.js": [0x0348], // -> mainLoop
    "enterPlayMode.js": [0x031a], // -> round init (falls into mainLoop)
    "advanceToNextLevel.js": [0x031a],
    "setUpRoundAndHoldIntro.js": [0x031a],
    "resetStateAndShowSetup.js": [0x01f9], // -> reset/entry handler (re-enters play)
    "submitHighScoresAndReset.js": [0x01f9],
    "rearmMachineAndBranchOnCredits.js": [0x021c], // -> credit-screen hold (displays forever)
  },
  dkong: {
    // 0x1dbd (dispatchEffectState) needs the restored guest-stack bracket (push16(RESUME); m.call) — its handlers' tail `ret` pops it; a direct call dissolves it -> the barrel-jump-over reset. Load-bearing ABI.
    "runGameplayFrame.js": [0x1dbd],
    "runDeathAnimationSubstate.js": [0x1dbd],
    "runRivetBoardInterludeFrame.js": [0x1dbd],
  },
};

/**
 * DEBT: calls that already existed the first time the guard ran for a game. Recorded, not blessed.
 * ★ NOT ESTABLISHED as dissolvable: none of these is a forever loop (checked), but many are tail
 * chains that never return and at least one pops its caller's return deliberately (load-bearing ABI);
 * no entry is a verdict. Checked as a SUBSET, keyed by caller AND target, so a NEW caller reaching an
 * indebted callee still fails. Re-derive with `findStaleMcalls`; never hand-edit.
 */
export const DEBT = {
  frogger: {}, // idiomatic port complete (call=0): every m.call dissolved, no generator debt remains
  dkong: {
    "advanceBarrelMotion.js": [0x1fac, 0x1fe5, 0x1fef, 0x2053, 0x20ec],
    "advanceBarrelTileAnimation.js": [0x21ba],
    "advanceFallingBarrel.js": [0x2101, 0x2104, 0x2118],
    "advanceFire.js": [0x333d],
    "advanceLiveFires.js": [0x3202],
    "advanceRollingBarrel.js": [0x202f, 0x2038, 0x215f, 0x21ba, 0x24b4],
    "loc_02e3.js": [0x062a],
    "loc_1bec.js": [0x1c05],
    "loc_1bf2.js": [0x1c05],
    "loc_1c05.js": [0x2b1c],
    "loc_1f8d.js": [0x1f83],
    "loc_1fac.js": [0x1fce, 0x21ba],
    "loc_202f.js": [0x2038],
    "loc_2038.js": [0x21ba],
    "loc_2053.js": [0x2079, 0x2083, 0x21ba, 0x24b4],
    "loc_2079.js": [0x21ba],
    "loc_2083.js": [0x20a2, 0x20c3, 0x21ba],
    "loc_20a2.js": [0x20b5, 0x20c3],
    "loc_20b5.js": [0x20c3, 0x20e1],
    "loc_20c3.js": [0x21ba],
    "loc_20e1.js": [0x20c3],
    "loc_2101.js": [0x2104, 0x24b4],
    "loc_2118.js": [0x2146, 0x2153],
    "loc_2146.js": [0x2153],
    "loc_2153.js": [0x21ba],
    "loc_215f.js": [0x21ba],
    "loc_2b1c.js": [0x29af],
    "publishBarrelSprite.js": [0x1f8d],
    "retireBarrelAtEndOfRange.js": [0x1fce, 0x21ba],
    "retireBarrelIntoOilDrum.js": [0x21ba],
    "runAttractDemoFrame.js": [0x197a],
    "runGameplayFrame.js": [0x1f72],
    "serviceBarrelSlotIfLive.js": [0x1f8d, 0x1f93],
    "stepBarrelLeft.js": [0x1ff6],
    "stepBarrelRight.js": [0x1ff6],
    "update25mBarrels.js": [0x1f83],
    "updateFires.js": [0x31b1],
  },
};
