// SPDX-License-Identifier: GPL-3.0-only
/**
 * showBonusScreen — paint a tier-selected status screen, then hold it with a count-length
 * sound + score + colour-cycle animation.
 *
 * Two gameplay-set config bytes choose a tier: the tier count starts at 5, gains 5 when the first
 * byte is 4, and gains another 5 when the second byte is 3, so it lands on 5, 10, or 15. That
 * single count then drives both what the screen SAYS and how long it animates:
 *   1. Lay the shared fixed panel (edge columns, both score HUDs, the common labelled runs), then
 *      stamp three text rows over it. The top two rows each pick one of three label strips by the
 *      tier (the 5 / 10 / 15 strip), so the screen reads differently per tier; the third row is a
 *      fixed strip. Two of the rows get a solid colour column beside them.
 *   2. Hold the finished screen for `count` passes. Each pass plays one sound, adds ten to the
 *      active player's score (a no-op unless a player is in play), advances the shared colour band
 *      one shade down the top row's column, and waits fifteen video frames — so it shimmers while
 *      it tallies, for as many passes as the tier.
 *
 * The name is best-effort: the mechanism is clear, but which game screen it is is unpinned.
 */

import { drawSharedPanel } from "./drawSharedPanel.js";
import { rowColToTileOffset } from "./rowColToTileOffset.js";
import { deriveTileWriteCursors } from "./deriveTileWriteCursors.js";
import { copyTileColumn } from "./copyTileColumn.js";
import { fillColourColumnAt } from "./fillColourColumnAt.js";
import { requestSound8 } from "./requestSound8.js";
import { addScore } from "./addScore.js";
import { cycleColumnColour } from "./cycleColumnColour.js";
import { waitFrames } from "./waitFrames.js";
import {
  BONUS_SCREEN_ROW1_TIER10_STRIP,
  BONUS_SCREEN_ROW1_TIER15_STRIP,
  BONUS_SCREEN_ROW1_TIER5_STRIP,
  BONUS_SCREEN_ROW2_TIER10_STRIP,
  BONUS_SCREEN_ROW2_TIER15_STRIP,
  BONUS_SCREEN_ROW2_TIER5_STRIP,
  BONUS_SCREEN_ROW3_STRIP,
  CRYSTAL_COUNT,
  DIAMOND_COUNT,
  LOOP_COUNTER,
  PLOT_RUN_LENGTH,
  TILE_COL,
  TILE_ROW,
} from "./names.js";

const CONFIG_A = CRYSTAL_COUNT; // first gameplay config byte; == 4 adds a tier
const CONFIG_B = DIAMOND_COUNT; // second gameplay config byte; == 3 adds a tier
const TIER_COUNTER = LOOP_COUNTER; // holds the tier count, then drained to 0 by the hold loop

// The two upper text rows each pick a label strip by tier; the third row is fixed.
const ROW1_STRIP = { hi: BONUS_SCREEN_ROW1_TIER15_STRIP, mid: BONUS_SCREEN_ROW1_TIER10_STRIP, lo: BONUS_SCREEN_ROW1_TIER5_STRIP }; // tier 15 / 10 / 5
const ROW2_STRIP = { hi: BONUS_SCREEN_ROW2_TIER15_STRIP, mid: BONUS_SCREEN_ROW2_TIER10_STRIP, lo: BONUS_SCREEN_ROW2_TIER5_STRIP };

const HOLD_FRAMES = 15; // video frames each hold pass waits
const HOLD_SCORE = 16; // packed-BCD amount added each pass (+10 on screen)
const CYCLE_COLUMN = 15; // the top row's column, cycled through the palette while holding

/** Pick a strip by tier: the 15-strip, the 10-strip, or (otherwise) the 5-strip. */
function stripForTier(count, strip) {
  if (count === 15) return strip.hi;
  if (count === 10) return strip.mid;
  return strip.lo;
}

/** Seat the tile cursor at (column, row) and derive its colour-RAM / video-RAM write cursors. */
function seatCell(m, column, row) {
  m.mem8[TILE_COL] = column;
  m.mem8[TILE_ROW] = row;
  rowColToTileOffset(m);
  deriveTileWriteCursors(m);
}

export function* showBonusScreen(m) {
  const { mem8 } = m;

  // Choose the tier from the two config bytes: 5, then +5 per matching byte -> 5/10/15.
  let count = 5;
  if (mem8[CONFIG_A] === 4) count += 5;
  if (mem8[CONFIG_B] === 3) count += 5;
  mem8[TIER_COUNTER] = count;

  // 1. The shared fixed panel, then three text rows.
  drawSharedPanel(m);

  // Row one: 12 glyphs at column 15, row 11 — the tier's strip.
  seatCell(m, 15, 11);
  mem8[PLOT_RUN_LENGTH] = 12;
  copyTileColumn(m, stripForTier(count, ROW1_STRIP));

  // Row two: 12 glyphs at column 17, row 11 — the tier's strip — then a colour column.
  seatCell(m, 17, 11);
  mem8[PLOT_RUN_LENGTH] = 12;
  copyTileColumn(m, stripForTier(count, ROW2_STRIP));
  fillColourColumnAt(m, 17, 0xa3);

  // Row three: 15 glyphs at column 21, row 9 — a fixed strip — then a colour column.
  seatCell(m, 21, 9);
  mem8[PLOT_RUN_LENGTH] = 15;
  copyTileColumn(m, BONUS_SCREEN_ROW3_STRIP);
  fillColourColumnAt(m, 21, 0xa6);

  // 2. Hold the screen for `count` passes, shimmering the colour band as it tallies.
  let remaining;
  do {
    requestSound8(m); // one sound per pass
    addScore(m, HOLD_SCORE); // +10 to the active player's score (dropped in attract/demo)
    cycleColumnColour(m, CYCLE_COLUMN);

    yield* waitFrames(m, HOLD_FRAMES); // hold fifteen frames

    remaining = mem8[TIER_COUNTER] - 1;
    mem8[TIER_COUNTER] = remaining;
  } while (remaining !== 0);
}
