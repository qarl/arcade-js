// SPDX-License-Identifier: GPL-3.0-only

/**
 * Donkey Kong work-RAM constants for the idiomatic layer.
 *
 * Maps Donkey Kong work RAM (0x6000-0x6BFF) to meaningful names for the
 * idiomatic layer. Every constant here was proposed by a drafter and then
 * independently re-derived by a SEPARATE verifier — each holds on either a
 * reproduced control-poke or an unambiguous ROM cite, never on the drafter's
 * word alone.
 *
 * The addresses stay hex in `../translated/` on purpose: that layer is the
 * oracle. This file is a naming convenience for the idiomatic layer and must
 * never be treated as the source of truth for behaviour.
 *
 * The full evidence trail — the drafters' proposals and the verifiers'
 * adversarial re-derivations — is `ram-findings-player.md`, `ram-findings-world.md`,
 * `ram-verify-player.md` and `ram-verify-world.md`. They are NOT beside this file:
 * they lived in the retired `games/dkong/optimized/` layer and were deleted with it
 * in commit 080838f, so they are in git history only (`git show
 * 080838f^:games/dkong/optimized/ram-findings-player.md`).
 *
 * TWO BYTES WERE NAMED BY BOTH VERIFIERS (their halves overlapped on the live
 * player-context block) — independent corroboration, not a conflict. Each keeps
 * ONE canonical name; the other verifier's name is preserved in the findings
 * files and noted inline where it aids a code search:
 *   0x6228  LIVES               (player findings also called it PLAYER_LIVES)
 *   0x622D  BONUS_LIFE_AWARDED  (player findings also called it EXTRA_LIFE_AWARDED)
 */

// ── Sprite / display buffer ──────────────────────────────────────────────────
// Sprite-record field offsets (into any 4-byte record in SPRITE_BUFFER). Grounded on
// boards/dkong/video.js drawSprites, transcribed from MAME 0.288 dkong_v.cpp, which decodes each
// 4-byte record as +0 y-select / +1 code (bit7 = raster flipy = the game frame's HORIZONTAL flip)
// / +2 colour+bank (bit7 = raster flipx) / +3 x. SPRITE_X / SPRITE_Y carry their own live-MAME
// grounding below. See SPRITE_BUFFER's 90° note for why the raster and game axes swap.
/** [seen] Sprite-record field: X (+0). Grounded byte-exact vs MAME (== MARIO_X, 1819 attract frames);
 *  raster reads it rotated as the y-coord. */
export const SPRITE_X = 0x00;
/** [seen] Sprite-record field: tile code (+1); bit7 = horizontal flip. */
export const SPRITE_CODE = 0x01;
/** [seen] Sprite-record field: colour/attribute (+2). */
export const SPRITE_ATTR = 0x02;
/** [seen] Sprite-record field: Y (+3). Grounded byte-exact vs MAME (== MARIO_Y, 1819 attract frames);
 *  raster reads it rotated as the x-coord. */
export const SPRITE_Y = 0x03;
/** Sprite shadow buffer: 96 hardware sprite records × 4 bytes at 0x6900-0x6A7F. The CPU fills it and
 *  the i8257 DMA blits it to sprite RAM 0x7000 on the rising DRQ edge every vblank (sub_0141, ROM
 *  0x0141: ch0 src 0x6900, ch1 dst 0x7000, count 0x180 = 96×4). Boot/board-setup clears the 384-byte
 *  span (sub_0874). MARIO_SPRITE_RECORD (0x694C) lives inside it.
 *  RECORD LAYOUT (game frame): +0 X (SPRITE_X), +1 code (SPRITE_CODE, bit7 = flip), +2 attr
 *  (SPRITE_ATTR), +3 Y (SPRITE_Y). [seen]: +0 == MARIO_X and +3 == MARIO_Y observed byte-exact on the
 *  real ROM under MAME across 1819 attract frames. 90° NOTE: the video hardware reads each record
 *  ROTATED (raster +0 = y, +3 = x) — the +0-X/+3-Y (game) vs +0-y/+3-x (raster) disagreement is the
 *  portrait rotation, NOT a bug; do NOT "fix" the X/Y naming. Named sub-bases inside the buffer:
 *  ACTOR_SPRITES, TOP_SPRITES, OBJECT_COLLISION_SPRITES, POPUP_SPRITE (below).
 *  HOW WE KNOW: the DMA descriptor names 0x6900 as ch0 SOURCE and 0x7000 as ch1 DEST — an unambiguous
 *  ROM + i8257-hardware cite. */
export const SPRITE_BUFFER = 0x6900;
/** [seen] (own byte: 82 vals 0..151, 258 transitions, RUN-2P) A 10-record (40-byte) sprite-object group at SPRITE_BUFFER+8 (0x6908-0x692F). sub_004e (ROM 0x004E
 *  `ld de,0x6908 / ld bc,0x28 / ldir`) block-copies a ROM template into it; the record fields are then
 *  positioned by rst-0x38 stride-4 add-loops. CONTENT is scene-dependent (board decor, cutscene
 *  props) but the STRUCTURE — 10 records inside SPRITE_BUFFER — is fixed. HOW WE KNOW: sub_004e
 *  hard-wires DE=0x6908/BC=0x28 (one unambiguous role) + 11 optimized routines target it identically. */
export const SPRITE_OBJ_BLOCK = 0x6908;
/** [seen] (own byte, the record's +0 X: 168 vals 0..227, 1241 transitions, RUN-A; == MARIO_X) Mario's 4-byte hardware sprite record: +0 X (0x6203), +1 code (0x6207), +2 attr (0x6208), +3 Y
 *  (0x6205), copied in that deliberate order by entry_1da6 (ROM 0x1DA6) and DMA'd to sprite RAM
 *  0x704C. Observed byte-identical to the source tuple; the hammer overrides +1 via loc_2f43.
 *  (Inside SPRITE_BUFFER, above.) */
export const MARIO_SPRITE_RECORD = 0x694C;
/** [seen] 10 sprite records (stride 4) inside SPRITE_BUFFER (0x6980-0x69A7); entry_2e04 mirrors the
 *  0x6500 object array's X/Y here. */
export const ACTOR_SPRITES = 0x6980;
/** [seen] The OBJ_ARRAY_65A0 (50m moving-object) hardware sprite group: 6 records x 4 bytes inside
 *  SPRITE_BUFFER (0x69B8-0x69CF). update50mMovingObjects refreshes it record-for-record from
 *  OBJ_ARRAY_65A0; advance50mObjectRow blanks culled records; the sprite DMA blits it with the rest
 *  of SPRITE_BUFFER. Grounded live vs MAME on poke-to-50m (pass 11): 1500/1500 active-record frames
 *  mirror OBJ_ARRAY_65A0 X/code/attr/Y exactly (obj X swept 244 distinct values, genuinely moving),
 *  and each sprite +0 blanks to 0 the instant its record is culled. */
export const OBJ_65A0_SPRITES = 0x69b8;
/** [seen] 3 sprite records (stride 4) inside SPRITE_BUFFER; initBoardState seeds them on every board
 *  except 100m. */
export const TOP_SPRITES = 0x6a00;
/** [seen] 3 collision sprite records (stride 4) inside SPRITE_BUFFER; scanObjectsAtMarioX/confirmObjectHit
 *  read +0 X / +3 Y / +1 flag vs Mario (cleared as a 5-record group by clearSpriteColumns). */
export const OBJECT_COLLISION_SPRITES = 0x6a0c;
/** [seen] Effect sprite record (4 bytes at 0x6A2C inside SPRITE_BUFFER, immediately before
 *  POPUP_SPRITE): +0 Y, +1 SPRITE_CODE, +2 SPRITE_ATTR, +3 X. entry_1ea0 builds it and stores its
 *  base into EFFECT_PARAM_PTR (0x6343); flashEffectSpriteThenAdvanceSequence flips bit0 of its code byte (0x60↔0x61) each effect
 *  beat, animateEffectSpriteThenRearmEffect steps it. Its +1 code field (0x6A2D) IS grounded [seen] live (flips 0x60↔0x61, 41
 *  transitions, tied to EFFECT_SEQ_STATE) — reach 0x6A2D as EFFECT_SPRITE + SPRITE_CODE. [seen] because
 *  grounding grounded the +1 field, not the base cell's own byte (same rating as sibling POPUP_SPRITE). */
export const EFFECT_SPRITE = 0x6a2c;
/** [seen] Score-popup sprite record inside SPRITE_BUFFER; awardScorePopup writes +0=MarioX, +1=glyph,
 *  +2=attr 7, +3=MarioY+0x14. */
export const POPUP_SPRITE = 0x6a30;

// ── Object-record arrays & shared fields ─────────────────────────────────────
/** [seen] Object-record field: active flag (+0); bit0 = active (the 0x6700 array also uses bit1 =
 *  occupied). Grounded live in real MAME 25m attract: 0x6400+0 took {0,1} (3 transitions), 0x6700+0
 *  took {0,1,2} (13 transitions) — its own byte, a live active-flag enum. */
export const OBJ_ACTIVE = 0x00;
/** [seen] Object-record field: X (+3). Grounded live in real MAME 25m attract: 0x6403 swept 227 distinct
 *  values 0..240, 0x6703 223 distinct — its own byte, a live horizontal sweep (stronger than the earlier
 *  transitive sprite-X grounding: gatherSpriteRecords obj+3 -> sprite+0 = X). */
export const OBJ_X = 0x03;
/** [seen] Object-record field: Y (+5). Grounded live in real MAME 25m attract: 0x6405 took 22 distinct,
 *  0x6705 158 distinct (77..243) — its own byte, a live vertical sweep (stronger than the earlier
 *  transitive sprite-Y grounding: gatherSpriteRecords obj+5 -> sprite+3 = Y). */
export const OBJ_Y = 0x05;
/** [seen] Object-record field: sprite tile code (+7); gatherSpriteRecords copies to sprite +1. Grounded
 *  live in real MAME 25m attract: 0x6407 cycled {61,62,189,190}, 0x6707 11 distinct animation frames. */
export const OBJ_SPRITE_CODE = 0x07;
/** [seen] Object-record field: sprite attribute (+8); gatherSpriteRecords copies to sprite +2. Grounded
 *  live in NATURAL attract (zero pokes, RUN-A2, probed at 0x6408): own byte {0,1}, 15 transitions, with
 *  only two gameplay writers — pc 0x315D (2477x, writes 1) and pc 0x316A (768x, writes 0), both inside
 *  spawnRequestedFireAndRecolorLiveFires — plus 5 board-init writes at pc 0x0F69/0x1230. The hammer A/B is the causal control. */
export const OBJ_SPRITE_ATTR = 0x08;
/** [seen] Object-record field (+0x18): spawnRequestedFireAndRecolorLiveFires's pending-insert marker. Grounded live: takes {0,1}, held
 *  at 1 for 310 frames (natural attract) / 186 (credited 1P) / 70 (board 2), and set ONLY on frames whose
 *  INSERT arm (ROM 0x319D) fired — identically 0 across all 6667 board-3 frames, where 0x319D never ran. */
export const OBJ_INSERT_REQUESTED = 0x18;
/** [seen] The two-record hammer pair's IN-PLAY flag (+0x01 of OBJ_PAIR_6680 only — 0x6681 / 0x6691).
 *  ★ SCOPED DELIBERATELY, NOT a shared object-record field: +0x01 carries unrelated roles elsewhere
 *  (0x1F93, 0x212B, 0x2D92/0x2D9D, 0x2E21/0x2E26), so a generic OBJ_* name here would be a trap.
 *  Marks which of the two hammers Mario grabbed. Set by latchHammerTouch (ROM 0x296A -> 0x6681,
 *  0x296F -> 0x6691) and CLEARED by updateActiveHammer at ROM 0x2F61 at hammer expiry, alongside
 *  MARIO_HAMMER_ACTIVE — a complete lifecycle, not a sticky-until-board-reset flag. Two independent
 *  readers agree: recordHammerHitOnObject (0x2826) and driveHammerSprite (0x2EDF). [seen] not [seen]:
 *  no grounding record observes 0x6680/0x6690/0x6681/0x6691 — lifting it needs a run that grabs a
 *  hammer and watches the flag rise, hold, and clear at expiry. */
export const HAMMER_IN_PLAY = 0x01;
/** [seen] Object-record field: per-object collision half-extent on the X axis (+0x09) — the extra span
 *  added to the caller's base tolerance in the bounding-box overlap test. findCollidingObject and
 *  countObjectOverlaps read it paired with OBJ_X (+3); writers (service50mObjectSpawnRequest,
 *  driveHammerSprite, buildPendingHammerSprite, ...) stamp small span constants. Verified by the axis
 *  pairing against the [seen]-grounded findCollidingObject; no non-collision reader. Live spot-check on
 *  poke-to-50m (pass 11): +0x09 held 8 / +0x0a held 3 on active records — fixed span constants, so
 *  [seen] (grounded-by-reference), not a swept-byte [seen]. */
export const OBJ_HIT_EXTENT_X = 0x09;
/** [seen] Object-record field: per-object collision half-extent on the Y axis (+0x0a), paired with
 *  OBJ_Y (+5) in the bounding-box overlap test. Mirror of OBJ_HIT_EXTENT_X. */
export const OBJ_HIT_EXTENT_Y = 0x0a;
/** [seen] Object-record field: per-object state-machine selector (+0x0d). Grounded live: 0x640d took
 *  meaningful small-enum values across 23 transitions over the object lifecycle in real MAME 25m attract
 *  (its own byte — a state field, not a coordinate/pointer/timer/count). Every site READS-and-dispatches
 *  or WRITES-a-next-state on it. Enums differ per array: 0x6500 array (obj_2e12: state 4 -> loc_2e84);
 *  0x6400 stride-0x20 array (entry_333d movement/collision state machine; entry_333d's code writes 0/4/8.
 *  RECONCILED (pass-5 50m real-ROM run, credited board 2): the 0x6400-array records take the FULL
 *  {0,1,2,4,8} enum live, with substantial dwell — e.g. 0x6400+0d {0:1310,1:1513,2:587,4:267,8:317},
 *  0x6420+0d {..4:372,8:1019}, and 2081 gameplay frames showed state {4,8} on some 0x6400 record. The
 *  earlier 25m-attract {0,1,2} was just the demo never running the movement/collision arm that reaches
 *  {4,8} — the entry_333d {0,4,8} write set is real; value-set now grounded [seen]);
 *  0x6600 array (sub_27da spawn -> 8, advanceBoardObjectTravel bit3 land -> 4, seed75mBoardObjects inits 8).
 *  Offset < 0x10, so it stays IN-record for the stride-0x10 arrays too — no cross-record aliasing.
 *  Directly analogous to the shared OBJ_ACTIVE. */
export const OBJ_STATE = 0x0d;
/** [seen] Object-record field: low/high byte of a saved 16-bit table-walk pointer (+0x1a/+0x1b)
 *  into a ROM path table near 0x3A70. Walker chain: sub_342c/sub_3478 reload it, loc_3445
 *  advances+saves it and zeroes it on the 0xAA terminator. Grounded live vs MAME: contiguous
 *  16-bit pointer stepping +1/frame, high byte constant 0x3A, rewinds to 0 when idle; live at
 *  records 0/1. Mechanism (saved walk pointer) grounded; which path it walks is not.
 *  OFFSET >= 0x10 -> in-record ONLY for the stride-0x20 arrays (OBJ_ARRAY_64 / OBJ_ARRAY_67);
 *  aliases the next record on the stride-0x10 arrays. */
export const OBJ_WALK_PTR_LO = 0x1a;
export const OBJ_WALK_PTR_HI = 0x1b;
/** [seen] Saved iterator pointer (word) walking the 0x6400 stride-0x20 array; entry_31b1 seeds/advances
 *  it, entry_3202 / sub_298c re-load it (pointer passed through memory). */
export const OBJ_ITER_PTR = 0x63c8;
/** [seen] THE FIRES. Object array, stride 0x20. The per-frame driver walks 5 on every board; the
 *  collision arm is per-board and sweeps 5 on boards 1-3, 7 on 100m; sub_2880 / entry_31b1.
 *  Live on ALL FOUR boards. IDENTITY GROUNDED on the real ROM under
 *  MAME 0.288, on a NATURAL zero-poke 25m run (scratchpad/grounding-object-arrays.md): forcing the
 *  five records' +0 to 0 erases the fireball from the screen completely (0 of 40 sampled frames,
 *  0 px) while leaving the barrels statistically untouched (616 px / motion 333 vs baseline
 *  616 / 328); in the tight A/B the first frame that differs carries a single blob at cols 101..114,
 *  rows 231..245 — this array's logged record position to the pixel; and boxes drawn at the logged
 *  positions land on a fireball and nothing else on every board (2 records for all 2176 gameplay
 *  frames on 75m, 5 on 100m spawned one per 128 frames). The record activates at (X=39, Y=232) every
 *  time on 25m, which is OBJ_RECORD_66A0's board-1 X — the fire is born at the fixed hazard.
 *  HONEST FLOOR: the X-pin POSITIVE control is a NO-OP here — the ROM recomputes +3 each frame from
 *  state held elsewhere, so the identity rests on the kill control plus positional correlation, not
 *  on a coordinate command. "Records 0-4 grounded" is a property of the LOGGER, which sampled five —
 *  its probes read records 0..4 and nothing above. [seen] from the lift, not from MAME: the board-4
 *  arm of the 0x0FCD table (seed100mBoardObjects) activates records 5 and 6 off IX=0x64A0 at stride
 *  0x20, and board 4's collision arm (the sweep entered at 0x2901) runs B=7 over this array, where
 *  boards 1-3 run B=5. So on 100m the page carries SEVEN live records and the two above the probe
 *  window were never observed at all. The identity is unaffected — it rests on the 25m kill A/B, and
 *  on 25m five records are everything live (the per-frame driver walks 5, the board-1 collision arm
 *  sweeps 5). But the observed five is a FLOOR on 100m, not a total.
 *  Field-level: record-0's fields all took live values in real MAME 25m attract. */
export const OBJ_ARRAY_64 = 0x6400;
/** [seen] PARTIAL — records 0-1 only. Object ("actor") array, stride 0x10, 10 records (0x6500-0x659F);
 *  update75mActorObjects, mirrored to ACTOR_SPRITES. Grounded live on 75m (RUN-B3): record 0 active for
 *  3711 frames with X sweeping 213 distinct values over 1873 transitions, and record 1 also activates.
 *  RECORDS 2-9 NEVER ACTIVATED in any run, and the array is entirely dormant on boards 1, 2 and 4 — so
 *  this is an honest record-0/1-only [seen], the same convention as OBJ_ARRAY_64/67, not full coverage. */
export const OBJ_ARRAY_65 = 0x6500;
/** [seen] Object array, stride 0x10, 6 records; sub_2591. GROUNDED (pass-5 50m real-ROM run, credited
 *  board 2): records 0-2 (0x65A0/B0/C0) live on 50m — active {0,1}, X sweeps the full 0..249 with 1704
 *  frame-to-frame transitions (the horizontally-moving 50m objects the M50 step shadows drive), Y
 *  row-fixed. Base exercised on the board it belongs to; honest — records 3-5 not separately checked. */
export const OBJ_ARRAY_65A0 = 0x65a0;
/** [seen] Object array, stride 0x10, 6 records; advanceBoardObjectTravel (land/deactivate on +0d bit3). Grounded live on
 *  75m (RUN-B3), ALL SIX records: each active ~5180/6204 board-3 frames, each record's Y (+5) sweeping 154
 *  distinct values over ~1550 frame-to-frame transitions, X in {55,119}, state (+0x0D) in {0,4,8}. Its two
 *  writers ran only here — 0x27DA (spawn) and 0x2797 (animate), 1609x each, and 0x on boards 1/2/4, where
 *  no record was ever active. */
export const OBJ_ARRAY_66 = 0x6600;
/** [seen] Object pair, stride 0x10, 2 records (0x6680 / 0x6690); seedSpriteObjectPair, gathered to 0x6A18. */
export const OBJ_PAIR_6680 = 0x6680;
/** [seen] Single object record; search25mObjectOverlap sweep3 (count 1), loc_11fa scatters a ROM template
 *  into it. Grounded live as per-board constants: board 1 active=1, X=39, Y=224, code=112 (3722 frames
 *  attract / 5267 credited 1P); board 2 active=1, X=127, Y=120, code=64 (5271 frames); boards 3 and 4
 *  all-zero. It is seeded (loc_11FA) exactly on the boards whose collision arm sweeps it and lies dormant
 *  on the boards whose arms do not — the arms and the record agree. */
export const OBJ_RECORD_66A0 = 0x66a0;
/** [seen] THE BARRELS. Object array, stride 0x20, 10 records spanning page 0x68 (0x6700-0x6840);
 *  sub_2880 / entry_2c8f / sub_1f72. Board 1 only (ROM 0x1F72 returns unless BOARD == 1); during
 *  gameplay it is identically zero on 50m, 75m and 100m. IDENTITY GROUNDED on the real ROM under
 *  MAME 0.288, natural zero-poke 25m (scratchpad/grounding-object-arrays.md): forcing the ten
 *  records' +0 to 0 collapses barrel motion 328 -> 29 and produces no new barrel, while the fireball
 *  is untouched (34/40 frames vs baseline 35/40); pinning the records' +3 X every frame parks EVERY
 *  barrel at the commanded column (baseline spans cols 0..173; pinned to X=0x28 it spans 0..62, to
 *  X=0xA0 it clusters at ~145) and nothing else on screen moves — a working positive control, which
 *  the fire array does not have. Live sprite codes are six barrel frames x the 0x80 flip bit.
 *  Records 0-8 grounded; records 6..9 never activated together in any run.
 *  Field-level: record-0's fields all took live values (full-playfield barrel) in 25m attract. */
export const OBJ_ARRAY_67 = 0x6700;

// ── Coins & DIPs ─────────────────────────────────────────────────────────────
/** [seen] (own byte took 1,2,3 as coins inserted, TAP-B1 write-tap / 0->1 at coin in RUN-1P) Credit count, BCD, capped at 0x90 (ROM 0x01AC). Consumed by the start handlers; while non-zero
 *  the attract handler advances GAME_STATE. Observed 0→1 at coin, →0 at start. */
export const CREDITS = 0x6001;
/** [seen] (own byte {0,1}: took 0x01 on a coin then reset; caught by write-tap 0x6002 @f400 TAP-B1, invisible to per-frame sampling) Coins accumulated toward the next credit; reset to 0 when it reaches DIP_COINS_PER_CREDIT
 *  (ROM 0x01A0). Coin test 3C/1C: 1,2 coins → 1,2; the 3rd rolls a credit and resets it to 0. */
export const COINS_PARTIAL = 0x6002;
/** [seen] (own byte {0,1}: cleared on a coin then re-armed, 3 transitions, RUN-1P) Edge latch for the coin line (IN2 bit 7). Held 1 while no coin present; a coin counts only when
 *  it finds the latch set, then clears it — so holding the coin line does not repeat-credit
 *  (ROM 0x017B). Proven by the coin test: each pulse counted exactly once. */
export const COIN_EDGE = 0x6003;
/** [seen] (own byte swept 3/4/5 across the Lives DSW settings, DSW sweep; =3 default held live in every run) Lives per game, 3-6, from DSW0 (ROM 0x020E `and 0x03 / add a,0x03`). Copied into LIVES at game
 *  start. DIP sweep: 0x80/81/82/83 → 3/4/5/6. */
export const DIP_LIVES = 0x6020;
/** [seen] (own byte swept 7/16/21 = 7000/10000/15000 pts across the Bonus-Life DSW settings, DSW sweep; =7 default held live) Extra-life threshold in BCD thousands: 0x07/0x10/0x15/0x20 = 7000/10000/15000/20000. Derived
 *  from DSW0 bits 2-3 at ROM 0x0214; compared against the score's thousands pair at ROM 0x036E. */
export const DIP_BONUS_LIFE = 0x6021;
/** [seen] (own byte held constant 1 across every run and the DSW sweep -- NO live variation, though its coinage siblings 0x6023/0x6025 did vary; the DSW-decode/display role is ROM-cited @0x07AD) Coins needed for a 1-player game — DISPLAY value only, written to VRAM 0x756C by ROM 0x07AD. */
export const DIP_COINS_FOR_1P = 0x6022;
/** [seen] (own byte took {1,2} across DSW settings, DSW sweep) Coins needed for a 2-player game — DISPLAY value only, written to VRAM 0x756E by ROM 0x07B1
 *  (with a tens-digit split for "10"). */
export const DIP_COINS_FOR_2P = 0x6023;
/** [seen] (own byte held constant 1 across the DSW sweep -- NO live variation, though the coinage nibble varies at sibling DIP_CREDITS_PER_COIN; DSW-decode role ROM-cited @0x01A2) Coins the mechanism must swallow per credit group (ROM 0x01A2). Coin test: 3 coins at 3C/1C →
 *  1 credit, partial resets. */
export const DIP_COINS_PER_CREDIT = 0x6024;
/** [seen] (own byte swept {1,2,3} across the Coinage DSW settings, DSW sweep) Credits awarded per completed coin group (ROM 0x01A9). Coin test: 1 coin at 1C/2C → 2 credits. */
export const DIP_CREDITS_PER_COIN = 0x6025;
/** [seen] (own byte took {0,1} across the Cabinet DSW settings, DSW sweep) Cabinet: 1 = upright, 0 = cocktail (DSW0 bit 7, ROM 0x024F). Selects whether P2 reads IN1 in the
 *  NMI (`jp nz,0x0098` @0x0087); mirrored to the flip-screen latch 0x7D82. Sweep: 0x80→1, 0x00→0. */
export const DIP_UPRIGHT = 0x6026;

// ── Game state & NMI dispatch ────────────────────────────────────────────────
/** [seen] (own byte reached the full enum {0,1,2,3}, 4 transitions, RUN-1P) Top-level game state: 0 power-on, 1 attract, 2 credited, 3 in-game. NMI dispatches through the
 *  4-entry rst 0x28 table at ROM 0x00CA on this value. Observed: →1@f5, →2 at the coin frame, →3 at
 *  the start frame. */
export const GAME_STATE = 0x6005;
/** [seen] (own byte {0,1}, 3 transitions, RUN-1P) Non-zero while no credited game is in progress (attract). Gates the NMI joystick read
 *  (`jp nz` @ROM 0x0080), the sound driver (`ret nz` @0x00EA), and rst 0x08. 1 from power-on, 0 the
 *  frame a credit is accepted (@ROM 0x08BE), 1 again at game over. */
export const ATTRACT = 0x6007;
/** [seen] (own byte: 256 vals 0..255, 2574 transitions, RUN-A) Prescaler paired with SUBSTATE_TIMER: rst 0x20 (ROM 0x0020) decrements this and, on underflow,
 *  falls into rst 0x18 to tick 0x6009. Low/fast half of the two-byte sub-state timer. */
export const SUBSTATE_TIMER_LO = 0x6008;
/** [seen] (own byte: 193 vals 0..192, 4154 transitions, RUN-2P) Frames remaining before the current sub-state may proceed; counts down 1/frame. rst 0x18
 *  (ROM 0x0018) decrements it and, unless it hit 0, discards the caller's remainder. The
 *  "wait N then go to sub-state M" idiom writes N here and M into 0x600A (the next byte). */
export const SUBSTATE_TIMER = 0x6009;
/** [seen] (own byte: 19 vals 0..23, 78 transitions, RUN-2P) Sub-state dispatch index WITHIN the current GAME_STATE. In-game (state 3) the handler at
 *  ROM 0x06FE does `ld a,(0x600a) / rst 0x28` through the 29-entry table at 0x0702. Indices below are
 *  HEX (an earlier note mixed decimal and hex in one list and mis-stated gameplay as "13"; the table was
 *  re-dumped from the ROM to settle it):
 *  0x07=opening Kong-climb cutscene (NOT a rescue), 0x08=how-high, 0x0A=board setup,
 *  0x0C=gameplay (-> ROM 0x197A, the shared per-frame update cascade), 0x0D=the dispatchDeathAnimationPhase router cluster
 *  entered when Mario stops being active (-> ROM 0x127C), 0x0E=P1 death (-> ROM 0x12F2),
 *  0x16=board-cleared/advance. Board-complete writes 0x16 (ROM 0x1E80 rivet-zero;
 *  girder/rescue boards likewise). NOTE: this is a corrected name — arcade2 commit 14da179 called
 *  this address a "rescue flag" after seeing 7 at a board transition; 7 is the NEXT board's intro.
 *  Board-to-board progression and the level loop are real and validated-by-play regardless of this
 *  byte's name. Proven: poking 7 mid-board replays the intro and freezes BOARD/LEVEL/SEQPTR;
 *  poking 0x16 advances 25m->100m. */
export const GAME_SUBSTATE = 0x600A;
/** [seen] (own byte toggled {0,1} 5x as play alternated P1/P2, RUN-2P) Player currently up: 0 = P1, non-zero = P2. sub_055f (ROM 0x055F) selects the score slot from it
 *  (`ret z` → 0x60B2 P1, else 0x60B5 P2); sub_0350 reads it for the extra-life context. Toggled on
 *  the player switch (loc_13aa sets 1, loc_13bb clears 0). HOW WE KNOW: CONTROL — with 0x600D=1 an
 *  injected score award landed in P2_SCORE (0x60B6) not P1 (0x60B3), plus the unambiguous sub_055f
 *  cite. Mined from the optimization sweep + confirmed by a separate verifier. */
export const CURRENT_PLAYER = 0x600D;
/** [seen] Active-player index; value-lockstep mirror of CURRENT_PLAYER (loc_141e/144f/13aa/13bb write
 *  both in step). GROUNDED FURTHER in pass 13: the 2P DOUBLE-INC reader is no longer an unexercised
 *  path — a real 2-player MAME run (natural 2 coins + 2P start, zero pokes) observed it stepping
 *  0x0D -> 0x0F three times, at ROM 0x1344 with the P2 life-loss decrement at ROM 0x134E. The other two
 *  discriminating readers (cocktail P2-select, +0x12 substate) remain unexercised, so ground those on a
 *  cocktail run before a downstream decompile trusts them. */
export const ACTIVE_PLAYER_INDEX = 0x600e;
/** [seen] (own byte set to 1 at 2-player start, {0,1}, RUN-2P) 1 = two-player game, 0 = one-player. Written EXACTLY ONCE at game start, as the high byte of
 *  loc_08f8's `ld (0x600E),hl` (ROM 0x0938; HL=0x0100 on the 2P-start arm, 0x0000 on 1P). Every
 *  reader branches on it as "2-player": loc_09ab arms the alternation screen, loc_12f2 takes the 2P
 *  game-over path, handler_0779 draws the extra 2P glyphs (ROM 0x079B `cp 0x01 / call z`). HOW WE
 *  KNOW: single writer with values {0,1} + four consistent readers (ROM cite + cross-routine). */
export const TWO_PLAYER_GAME = 0x600F;
/** [code] Player-slot records: base 0x611C, stride 0x22, 5 records; field[0] = owner tag (1 = P1,
 *  3 = P2). loc_141e is ground-truth (compares field[0] vs 1 then 3); runBonusItemValueDisplay/sub_1486
 *  key it with 2*(0x600E)+1. Base + stride + owner-tag solid; full per-record layout inferred. */
export const PLAYER_SLOT_RECORDS = 0x611c;
/** [seen] (own byte walked 1->7 over the opening cutscene at real game start, RUN-1P) Step index of the opening Kong-climb cutscene; ROM 0x0A76 does `ld a,(0x6385) / rst 0x28` on it
 *  against the 8-entry table at 0x0A7A. Walks 1→7 over the cutscene (roar audio 0x608A=0x0F at
 *  step 7). Reached only while GAME_SUBSTATE (0x600A) == 7. */
export const INTRO_STEP = 0x6385;
/** [seen] Board-advance / "how high" render-sequence step index — the machine step for the
 *  GAME_SUBSTATE (0x600A) == 0x16 board-advance state. dispatchBoardClearedInterlude/runRivetBoardInterludeFrame/dispatchRivetBoardInterludeStep dispatch
 *  `ld a,(0x6388) / rst 0x28` through their board-parity tables on it; each step's routine renders
 *  one stage then `inc`s it to advance (a write of 0 resets/restarts the sequence). Step 0 is the
 *  how-high screen (loc_17b6). Grounded live (RUN-ADV): the own byte walked {0,1,2,3,4,5} (step 1 for
 *  160 frames, 2 for 352, 3 for 192, 4 for 384, 5 for 704), and every writer was caught by PC —
 *  0x1666, 0x1680, 0x1756, 0x176B, 0x17AD, 0x1822, 0x186E, 0x187F, 0x18C5, 0x1962 (the per-step render
 *  routines, each `inc`ing it) PLUS pc 0x306E, which is advanceSequenceStepWhenTimerExpires's indirect
 *  `inc (hl)` (2 writes) — direct confirmation of the SEQ_ADVANCE_PTR indirection. */
export const BOARD_ADVANCE_STEP = 0x6388;
/** [seen] (own byte {0,8}, RUN-attract) Saved copy of SND_BGM taken when a hammer is
 *  grabbed (buildPendingHammerSprite / ROM 0x2FB4), so updateActiveHammer can restore the
 *  pre-hammer tune to SND_BGM at hammer expiry (ROM 0x2F79). Observed 0x08 (25m theme) saved
 *  at the grab, held through the ~876-frame active hammer while SND_BGM plays the hammer tune
 *  0x04, then read back to restore SND_BGM at expiry. Not cleared on restore (goes stale until
 *  the next grab / attract-cycle reset). */
export const HAMMER_SAVED_BGM = 0x6389;

// ── Player & motion ──────────────────────────────────────────────────────────
/** [seen] (own byte: 14 vals 0..209, 407 transitions, RUN-1P) Cooked control word the movement code reads: bit0 Right, bit1 Left, bit2 Up, bit3 Down (held),
 *  bit7 = jump press-edge (set exactly one frame per press). Built and stored by readControls (ROM
 *  0x00AC `ld (0x6010),hl`) and consumed by dispatchMarioMovement. */
export const P1_INPUT = 0x6010;
/** [seen] (own byte swept {0..22} on a real button press, 390 transitions, RUN-1P/2P; stays 0 in attract) Raw IN0/IN1 port byte for this frame (bit4 = jump button), kept so the next frame's edge detector
 *  (`cpl / and b`) can tell newly-pressed from still-held. Stored as the high half of readControls'
 *  `ld (0x6010),hl`. Steady 0x10 while jump held. */
export const P1_INPUT_RAW = 0x6011;
/** [seen] (own byte {0,1}, 10 transitions, RUN-2P) Player-alive flag: 1 = alive and processed, 0 = dead/inert. Set on landing to
 *  (0x6220) XOR 1 by entry_1c4f (ROM 0x1C57). Poking 0 mid-play freezes Mario and
 *  runs the death -> life-decrement -> respawn cycle, which restores it to 1. */
export const MARIO_ACTIVE = 0x6200;
/** [seen] (own byte {0,1,2,4}, 565 transitions, RUN-A attract) Walk-cycle animation index (values {0,1,2,4}); its low 2 bits feed the sprite code
 *  0x6207 every frame. Written ONLY by the two walk routines (walkMarioRight/walkMarioLeft, ROM
 *  0x1CA4/0x1CC0) and cleared on freeze-expiry (loc_1b55, 0x1B6B). NOT facing: Right and
 *  Left produce the same value set in reversed order. */
export const MARIO_WALK_ANIM = 0x6202;
/** [seen] (own byte: 168 vals 0..227, 1240 transitions, RUN-A) Mario's X position, in screen pixels. The movement code read-modify-writes it
 *  (advanceMarioWalkX, ROM 0x1CD5 `add a,b`); a poked value persists and later walking is relative
 *  to it, and prize collision compares it exactly against each item's stored X. */
export const MARIO_X = 0x6203;
/** [seen] (own byte {0,128}, 3184 transitions, RUN-B4) Low byte of the 16.8 fixed-point X (0x6203:0x6204, big-endian). Per airborne frame,
 *  delta(X*256 + this) equals the signed velocity 0x6210:0x6211 exactly. Cleared at jump
 *  init (loc_1b8a, ROM 0x1B99). */
export const MARIO_X_FRAC = 0x6204;
/** [seen] (own byte: 52 vals 0..240, 347 transitions, RUN-A) Mario's Y position, in screen pixels (larger = lower on screen). Read-modify-written by
 *  the climb/slope code (loc_1d11, ROM 0x1D14 `add a,(hl)`); a poked value persists and
 *  motion is relative to it; follows the girder slope while walking. */
export const MARIO_Y = 0x6205;
/** [seen] (own byte: 20 vals 0..240, 380 transitions, RUN-A) Low byte of the 16.8 fixed-point Y (0x6205:0x6206, big-endian) -- the value the ballistic
 *  integrator updates. Per-frame delta(Y*256 + this) = -(V + 8 - 16n) with V = 0x6212:0x6213
 *  and n = 0x6214 (verified 0 mismatches over 142 airborne frames). Cleared at jump init. */
export const MARIO_Y_FRAC = 0x6206;
/** [seen] (own byte: 16 vals 0..143, 614 transitions, RUN-A) Mario's sprite tile code in bits 0-6; bit 7 = horizontal flip / facing (1 = facing right).
 *  Copied to sprite-record byte +1 (0x694D) by entry_1da6. Every writer preserves bit 7 and
 *  ORs a state code (0x0E jump / 0x0F land / 0x06 ladder-top / walk-anim&3 walk / 03-05 climb). */
export const MARIO_SPRITE_CODE = 0x6207;
/** [seen] (own byte = constant 2 -- the colour/attr field -- whenever Mario active; the {0,2} 7 transitions are just board-boundary clears, NOT attr variation; no live attr value observed, LOW confidence. RUN-2P) Colour/attribute byte of Mario's sprite record (byte +2), copied to 0x694E by entry_1da6
 *  (ROM 0x1DB2); the video model decodes byte +2 as colour|bank|flip. Constant 2 in every
 *  observed frame -- named for the hardware field; LOW confidence (never varied, not pokeable). */
export const MARIO_SPRITE_ATTR = 0x6208;
/** [seen] (own byte: 79 vals 0..198, 1137 transitions, RUN-1P) Snapshot of X (0x6203) taken at the head of each airborne frame, before that frame's motion.
 *  Written by advanceMarioAirborneFrame (ROM 0x1BBC `ld (ix+0x0b),a`); observed to lag 0x6203 by exactly one
 *  frame through a jump, untouched while walking. */
export const MARIO_AIR_PREV_X = 0x620B;
/** [seen] (own byte: 49 vals 0..240, 260 transitions, RUN-A) Snapshot of Y (0x6205) taken at the head of each airborne frame, before gravity. Written by
 *  advanceMarioAirborneFrame (ROM 0x1BC2); lags 0x6205 by one frame; read by collision code at 0x29D6/0x29EE/0x2BE1. */
export const MARIO_AIR_PREV_Y = 0x620C;
/** [seen] (own byte {0,204,208,210,213,240}, 12 transitions, RUN-A) Y at the instant Mario left the ground. The fall-height test computes (curY - 0x0F) cp this
 *  (entry_1c76, ROM 0x1C7F); not-below makes the fall fatal (sets 0x6220). Written at jump init
 *  (0x1BAC) and fall init (0x1F6E). */
export const MARIO_AIR_START_Y = 0x620E;
/** [seen] (own byte {0..4}, 1865 transitions, RUN-A) Ground walk/climb sub-step timer. While nonzero the move code shifts Mario 1px and decrements
 *  it (walkMarioRight/walkMarioLeft, ROM 0x1C94/0x1CB0); at zero it advances the walk animation and reloads
 *  (2 walk / 3-4 climb). Poking 20 gives 20 frames of 1px/frame. NOT "jump phase" -- a jump never
 *  touches it. */
export const MARIO_MOVE_STEP_TIMER = 0x620F;
/** [seen] (own bytes live: HI 0x6210 {0,255} 75 transitions RUN-B4, LO 0x6211 {0,128} 9 transitions RUN-2P) Signed 16-bit horizontal velocity while airborne, big-endian (hi at 0x6210), 1/256 px/frame.
 *  Jump init loads +0x0080 (Right) / 0xFF80 (Left) / 0x0000 (loc_1b8a, ROM 0x1B8C). Each airborne
 *  frame delta(X16) equals this; poking the lo byte to 0x80 moves a vertical jump 0.5px/frame. */
export const MARIO_AIR_VX_HI = 0x6210;
export const MARIO_AIR_VX_LO = 0x6211; // [seen] lo byte of the airborne X velocity above (own byte {0,128}, 9 transitions RUN-2P)
/** [seen] (own bytes live, RUN-2P: HI 0x6212 {0,1} 9 transitions, LO 0x6213 {0,72} 9 transitions) Signed 16-bit INITIAL vertical velocity of the current jump/fall, big-endian (hi at 0x6212),
 *  1/256 px/frame; constant across the whole arc. Jump init sets 0x0148, a fall sets 0 (loc_1b8a,
 *  ROM 0x1B91/94). Gravity is derived from it and frame counter 0x6214: ΔY16 = -(V + 8 - 16n),
 *  verified exact including after poking V (0 mismatches / 142 frames). */
export const MARIO_AIR_VY_HI = 0x6212;
export const MARIO_AIR_VY_LO = 0x6213; // [seen] lo byte of the airborne Y velocity above (own byte {0,72}, 9 transitions RUN-2P)
/** [seen] (own byte: 44 vals 0..43, 2402 transitions, RUN-1P) Frames elapsed since Mario became airborne; drives the ballistic term. At exactly 0x14 the
 *  airborne handler arms the landing/fall check (0x621F := 1; entry_1c05, ROM 0x1C16). Poking to
 *  0x13 makes 0x621F flip one frame later. Zeroed at jump/fall init. */
export const MARIO_AIR_FRAMES = 0x6214;
/** [seen] (own byte {0,1}, 6 transitions, RUN-A) 1 = Mario is on a ladder / mid-climb; enables the Up/Down climb branch (gated at ROM 0x1ADB and
 *  0x1B43). Set per climb step (loc_1d49, 0x1D4B), cleared on reaching a ladder end (loc_1d67,
 *  0x1D73). Poking 1 (held) + Up makes Mario climb in mid-air with the ladder-centring X snap. */
export const MARIO_ON_LADDER = 0x6215;
/** [seen] (own byte {0,1}, 151 transitions, RUN-B4) Primary movement state: 0 = grounded, 1 = airborne (jumping or falling). First test in the
 *  movement machine (dispatchMarioMovement, ROM 0x1AC6). Set by jump init (0x1B73) and fall init (0x1F68),
 *  cleared on landing (0x1C52). Poking 1 while standing triggers the airborne handler immediately. */
export const MARIO_AIRBORNE = 0x6216;
/** [seen] (own byte {0,1}, 2 transitions, RUN-A) 1 = a hammer is in Mario's hands. Makes the input handler skip the jump-button test (dispatchMarioMovement,
 *  ROM 0x1AD4 -> 0x1AE6) and entry_2ed4 swap in the hammer sprite + BGM (0x6089 := 4). Poking 1
 *  turns on hammer BGM + sprite (0x694D = 0x88) + the duration counter 0x6394; a real grab holds it
 *  511 frames until 0x6394:0x6395 wraps past 512. */
export const MARIO_HAMMER_ACTIVE = 0x6217;
/** [seen] (own byte {0,1}, 2 transitions, RUN-A) A touched-but-not-yet-held hammer, latched during the airborne frames by the object search
 *  (entry_2954, ROM 0x295A) and transferred into 0x6217 when the post-landing freeze expires
 *  (loc_1b55, ROM 0x1B5D `ld a,(0x6218); ld (0x6217),a`). NB entry_2954 also clears it each time it
 *  runs, so an isolated poke does not always persist -- the transfer, not the poke, is the evidence. */
export const MARIO_HAMMER_PENDING = 0x6218;
/** [seen] (own bytes live, 5 transitions each, RUN-A: 0x621B {0,219}, 0x621C {0,243}) One of the two ladder-extent limits for the current climb, in (Y+8) units. The climb stepper
 *  stops and clears MARIO_ON_LADDER when (newY+8) equals EITHER 0x621B or 0x621C (loc_1d11, ROM
 *  0x1D28/0x1D2E). On 25m 0x621B was the smaller (top). CAUTION: the two writer paths (armMarioClimbAtLadderEnd vs
 *  entry_1b4e) store the pair in OPPOSITE order, so top/bottom is not settled -- treat as a pair. */
export const MARIO_CLIMB_LIMIT_A = 0x621B;
export const MARIO_CLIMB_LIMIT_B = 0x621C; // [seen] second climb-extent limit above (own byte {0,243}, 5 transitions RUN-A)
/** [seen] (own byte {0..4}, 375 transitions, RUN-B4) Post-landing freeze countdown; while nonzero the movement machine only decrements it (loc_1b55,
 *  ROM 0x1B59) and Mario is unresponsive. Landing loads 4 (entry_1c4f, 0x1C65); on expiry it applies
 *  0x6218 -> 0x6217, strips the sprite low nibble and clears MARIO_WALK_ANIM. Poking 40 freezes Mario
 *  for exactly 40 frames. */
export const MARIO_FREEZE_TIMER = 0x621E;
/** [seen] (own byte {0,1}, 151 transitions, RUN-B4) Airborne sub-phase: while 1 the handler runs the fall-height test each frame (entry_1c05, ROM
 *  0x1C0F -> entry_1c76). Set at airborne-frame 0x14 of a jump (near apex) OR immediately for a
 *  ledge/slope fall; cleared on landing. Observed 0 for jump frames 1-19, 1 from 20; 1 from frame 1
 *  of a fall (so not "descending"). */
export const MARIO_AIR_LANDCHECK = 0x621F;
/** [seen] (own byte {0,1}, 2 transitions, RUN-A) "This fall will kill him." Set by the fall-height test when Mario is >0x0F px below his take-off
 *  Y (entry_1c76, ROM 0x1C87); consumed on landing as MARIO_ACTIVE = (this) XOR 1 (entry_1c4f,
 *  0x1C55). Poking 1 mid-jump makes the landing kill Mario. */
export const MARIO_FATAL_FALL = 0x6220;
/** [seen] (own byte written 0x01 @f1492 on 75m only -- BOARD==3, TAP-SF-B3 write-tap; never fires on 25m/attract, girders continuous) One-shot "the ground went away -- start falling" trigger. Set by the slope/ledge contact check
 *  (entry_2acd, ROM 0x2ACF); the player-state reset sub_1f46 (0x1F49) consumes + clears it and puts
 *  Mario airborne with zero initial velocity. Poking 1 for one frame does exactly that next frame. */
export const MARIO_START_FALL = 0x6221;
/** [seen] (own byte {0,1}, 18 transitions, RUN-A) Toggles 0/1 across climb half-steps; the footstep sound (0x6080 := 3 via sub_1d8f) fires only on
 *  the 0 phase. Its only ROM sites are inside loc_1d51 (0x1D5C `xor 0x01` then `call z,0x1d8f`). It
 *  gates the sound but nothing else reads it -- low confidence. */
export const MARIO_CLIMB_SOUND_TOGGLE = 0x6224;
/** [seen] (own bytes live, RUN-A: LO 0x6394 256 vals 0..255 over 512 transitions, HI 0x6395 {0,1} 2 transitions) 16-bit up-counter for how long the current hammer has been active (loc_2f43, ROM 0x2F4C `inc (hl)`);
 *  the hammer ends when the high byte reaches 2 (~512 frames), clearing 0x6217 and restoring the BGM.
 *  Bit 3 of the low byte drives the 8-frame swing animation. */
export const HAMMER_TIMER_LO = 0x6394;
export const HAMMER_TIMER_HI = 0x6395; // [seen] hi byte of the hammer up-counter above (own byte {0,1}, 2 transitions RUN-A)

// ── Frame-sync & PRNG ────────────────────────────────────────────────────────
/** [seen] (own byte: 256 vals 0..255, 7828 transitions, RUN-2P) Pseudo-random accumulator: sub_0057 (ROM 0x0057, called each vblank) does
 *  0x6018 += FRAME + SPIN_COUNT — a decrementing counter plus a jittery one. Read as entropy at
 *  ROM 0x2186 etc. Measured: 2576 changes over 2600 frames, full byte range. */
export const RANDOM = 0x6018;
/** [seen] (own byte: 256 vals 0..255, 7863 transitions, RUN-1P) Spin counter: incremented once per main-loop pass, ~140×/frame (NOT a frame counter). Its jitter
 *  with per-frame workload is the point — it feeds the PRNG. Measured +138..+142 in gameplay, never
 *  +1 (ROM 0x02CD). */
export const SPIN_COUNT = 0x6019;
/** [seen] (own byte: 256 vals 0..255, 7863 transitions, RUN-1P) Frame counter: DECREMENTED once per vblank NMI (ROM 0x00B5). Everything periodic keys off it
 *  (`and 0x0F`, `and 0x1F`, rst 0x30 guards). Measured: exactly -1 every frame. */
export const FRAME = 0x601A;
/** [seen] (own byte {0,1,4,5}, 4 transitions, RUN-B4) Difficulty ramp = min(LEVEL + (DIFFICULTY_CLOCK >> 3), 5) — rises with level AND time on board
 *  (ROM 0x038F). Consumed by barrel/enemy behaviour (ROM 0x2186 etc). =1 on level 1. */
export const DIFFICULTY = 0x6380;
/** [seen] (own byte: 17 vals 0..16, 23 transitions, RUN-B4) Increments every 256 frames; every 8th increment recomputes DIFFICULTY (ROM 0x0386). Reset at
 *  board start. Measured: 257-frame cadence, resets when the board is built. */
export const DIFFICULTY_CLOCK = 0x6381;
/** [seen] 25m barrel slot-claim mode byte, and the selector for WHICH of two barrel kinds gets stamped.
 *  The 0x2C-cluster slot-claim entries record a mode value here (loc_2c49 leaves 1; a claimed slot leaves
 *  0x81 — the low bits are the mode, BIT 7 is the kind). Grounded live in real MAME: own byte took
 *  {0x00, 0x02, 0x80, 0x81} over 21 transitions in 14546 natural attract frames, and bit 7 selected the
 *  sprite triple stamped into the barrel record with 46/46 agreement — bit7=0 -> code/attr/mode
 *  0x15/0x0B/0x00 (38 observations), bit7=1 -> 0x19/0x0C/0x01 (8). It is set by ROM 0x2C72 exactly one
 *  frame before each alternate-kind claim (8 events). The two kinds coexisted on screen for 372 frames
 *  and carry different attribute bytes, hence different palettes.
 *  ★ REFUTED BY CODE (pass 15): this note used to continue "the attr-0x0C object DROPS with its X
 *  pinned at 59, the attr-0x0B object ROLLS". The X=59 pin comes from the ONE-waypoint table at
 *  0x39CC, selected by BIT 0 (ROM 0x2D4A `ld a,(0x6382) / rrca / jp c,0x2D83`), NOT by bit 7. The
 *  bits are independent — ROM 0x2C86 clears the mode, so 0x2C72's OR yields exactly 0x80, bit 7 set
 *  and bit 0 clear, and that barrel walks the FOUR-waypoint table 0x39C3 to (89,78). The run did not
 *  log this byte's VALUE at each of its 8 alt-kind stamps, so the likely (UNVERIFIED) reconciliation
 *  is that all 8 were 0x81, both bits set. Bit 7's grounded effect is the sprite triple above, plus
 *  the behaviour arms keyed off record +0x15 (ROM 0x20A2, 0x1ED3, 0x24C3). Which named Donkey Kong
 *  object each kind is was deliberately NOT established. */
export const BARREL_CLAIM_MODE = 0x6382;
/** [seen] (own byte: 256 vals 0..255, 7866 transitions, RUN-1P) The main loop's latched copy of the last FRAME it serviced; the loop spins on
 *  `ld a,(0x601A) / cp (hl) / jr z` (ROM 0x02D1) — the wait-for-vblank. Byte-identical to FRAME at
 *  the frame boundary except on overrun frames. */
export const FRAME_SEEN = 0x6383;
/** [seen] (own byte: 256 vals 0..255, 7866 transitions, RUN-1P) Increments once per serviced frame; sub_037f (ROM 0x037F) returns unless it wrapped, so the block
 *  below runs every 256 frames. Measured +1/frame. */
export const DIFFICULTY_PRESCALER = 0x6384;

// ── Board / level / sequence ─────────────────────────────────────────────────
/** [seen] (base byte = the saved LIVES field, took {1,2,3} as P1 died, RUN-1P/2P) Player 1's saved 8-byte context (LIVES,LEVEL,SEQPTR_lo,SEQPTR_hi,PLAY_INTRO,BONUS_LIFE,
 *  HOW_HIGH_INDEX,HOW_HIGH_LAST_SEQ). `ldir`'d to the live block 0x6228 on restore (ROM 0x09AB) and
 *  from it on death (ROM 0x12FE). */
export const P1_CONTEXT = 0x6040;
/** [seen] (base byte = P2's saved LIVES field, took {1,2,3} in the 2P game, RUN-2P) Player 2's saved 8-byte context, same field order. Restore ldir at ROM 0x09FE (0x6048→0x6228),
 *  save at ROM 0x1350. NOTE: 0x6049/0x604A/0x604B are P2's saved LEVEL/SEQPTR — NOT board registers;
 *  move_suite pokes them so this ldir doesn't clobber the live poke on the next restore. */
export const P2_CONTEXT = 0x6048;
/** [seen] (own byte = 1/25m natively in RUN-A, 4/100m via poke-to-advance in RUN-B4) Current board type: 1=25m girders, 2=50m conveyors, 3=75m elevators, 4=100m rivets. Re-derived
 *  from *BOARD_SEQ_PTR on every context restore (ROM 0x09B6/0x0A09). Per-board setup dispatch at
 *  ROM 0x0FCB. Proven: poking 1..4 selects the four boards; the sequence table pins the mapping. */
export const BOARD = 0x6227;
/** [seen] (own byte = 3 at start, decremented to 2/1 on deaths, 6-10 transitions, RUN-1P/2P) Lives remaining for the player currently up; offset 0 of the live context (0x6228-0x622F).
 *  Init from DIP_LIVES; `dec (hl)` on death (ROM 0x12FC), `inc` on bonus-life award; the on-screen
 *  lives indicator is redrawn from it (entry_06b8, ROM 0x06C7). Both verifiers confirmed it
 *  independently — poking 5 then dying reads 4 and draws 4 markers, and 3@f463 → 2@f1957 one frame
 *  into the death sub-state. (Player findings named it PLAYER_LIVES.) */
export const LIVES = 0x6228;
/** [seen] (own byte = 1 natively in RUN-A, 4 via poked level in RUN-B4) Level number, 1-based binary, clamped to 99 (`cp 0x64` @ROM 0x06E4). Bonus = min(10*LEVEL+40,80).
 *  Incremented once per completed level at ROM 0x1951 (`ld hl,0x6229 / inc (hl)`) when the board
 *  sequence hits its 0x7F terminator. */
export const LEVEL = 0x6229;
/** [seen] (own low byte observed = 0x65 -> init 0x3A65 at game start, RUN-1P; single meaningful value) 16-bit ROM pointer (lo,hi) into the board-order table; init 0x3A65. Board-complete does
 *  `inc hl / ld a,(hl) / cp 0x7f`; on the 0x7F terminator it reloads 0x3A73 (start of the L5+ group),
 *  so levels 5+ repeat forever. The byte it points at is copied to BOARD. */
export const BOARD_SEQ_PTR = 0x622A; // +1 = high byte
/** [seen] (own byte {0,1}; 1 seen at game start, RUN-1P) 1 = still play the opening cutscene for this player. Template value 1; zeroed by BOTH death
 *  handlers (ROM 0x12F6 `xor a / ld (0x622c),a`). ROM 0x0A71 reads it: non-zero advances 0x600A to
 *  sub-state 7 (cutscene), zero advances to 8 (how-high) — which is why post-death boards skip the
 *  intro. */
export const PLAY_INTRO = 0x622C;
/** [seen] (own byte {0,1}, 2 transitions, RUN-1P) Latch so the score-threshold extra life is granted once per player. sub_0350 (ROM 0x0350)
 *  early-outs on it (`ret nz`) and sets it to 1 (ROM 0x0375) immediately before `inc (LIVES)`.
 *  ROM-unambiguous, and the award path IS reached in attract: DIP_BONUS_LIFE (0x6021) is 0 at early
 *  boot, so the threshold is 0 and sub_0350 awards immediately — the go-live oracle shows LIVES → 1 in
 *  attract. Set to 1 once that award fires; 0 again at each new player's board start.
 *  (Player findings named it EXTRA_LIFE_AWARDED.) */
export const BONUS_LIFE_AWARDED = 0x622D;
/** [seen] (own byte {0,1} stepped at the HOW-HIGH interlude, RUN-1P/B4) Height index for the "HOW HIGH CAN YOU GET?" interlude, clamped to 5. Stepped when BOARD_SEQ_PTR
 *  differs from the copy in 0x622F; reset to 0 on level increment (ROM 0x195C). */
export const HOW_HIGH_INDEX = 0x622E;
/** [seen] (own byte observed = 0x65, copy of BOARD_SEQ_PTR low, at game start, RUN-1P; single meaningful value) Copy of BOARD_SEQ_PTR's low byte, used only to detect the pointer moved (ROM 0x0C11). */
export const HOW_HIGH_LAST_SEQ = 0x622F;
/** [seen] (own byte only seen as constant init 8 on 100m -- BOARD==4, RUN-B4; no live decrement caught. Rivet-subsystem liveness is the NEIGHBOR EDGE_RIVET_ARMED, 154 toggles + ROM `dec (hl)` @0x1A86; on 25m the byte is unrelated shared scratch) Rivets still in place on 100m; init 8 from ROM template 0x3DAC. `dec (hl)` per rivet removed
 *  (ROM 0x1A86); at 0 the board-complete test at ROM 0x1E80 forces GAME_SUBSTATE = 0x16. */
export const RIVETS_LEFT = 0x6290;
/** [seen] (own byte toggled {0,1} 154 transitions on 100m -- BOARD==4, RUN-B4 -- as Mario crossed rivet-edge columns; only 5 -- shared scratch -- on 25m) Edge-triggered one-shot armed latch in the rivet-removal subsystem. arm_1a4b SETs it to 1
 *  (ROM 0x1A4D) when the player reaches a rivet-board screen-edge column (MARIO_X 0x4B/0xB3);
 *  sub_1a33's READ+`dec a` gate (ROM 0x1A43) proceeds only if it was 1, and ROM 0x1A51 DISARMs
 *  it back to 0. Rivet-scoped one-shot: sits just below RIVET_PRESENT but is NOT part of the
 *  rivet array. */
export const EDGE_RIVET_ARMED = 0x6291;
/** [code] (base byte only seen as constant init 1/present on 100m -- BOARD==4, RUN-B4/2P; no per-rivet 1->0 clear caught on the base, the array/ROM cite @0x1A7B carries it; on 25m unrelated scratch) 8 per-rivet present flags (1 = still there) at 0x6292-0x6299; ROM 0x1A7B indexes 0x6292+b,
 *  tests+clears it, then decrements RIVETS_LEFT. (0x6291 = EDGE_RIVET_ARMED sits just below and
 *  is NOT part of the array.) */
export const RIVET_PRESENT = 0x6292; // [8]

// ── Collision-search result cells ─────────────────────────────────────────────
/** [seen] (own byte {0,1} live — nonzero only in SUB=3 attract; PLAY {0:6268,1:2823}, 20
 *  transitions, heavier when Mario is among barrels; no >1 seen this run) Board collision-search
 *  overlap counter. entry_3e99 clears it, runs entry_3ec3 (per-overlap `inc (0x6060)`) over both
 *  object groups (0x6700 ×10, 0x6400 ×5), then reads it back as the overlap severity code
 *  (0/1/2+/3+ → 0/1/3/7). Only these two routines touch it — transient within one
 *  dispatchBoardOverlapSearch dispatch, but single-meaning. */
export const OVERLAP_COUNT = 0x6060;
/** [seen] (16-bit WORD; recorded on every hit = 0x6700 or 0x6400 = OBJ_ARRAY_67/64 base exactly.
 *  The observable is the WORD: the low byte 0x6351 reads a constant page-aligned 0x00; the high
 *  byte 0x6352 is the array classifier — entry_1ea0 `cp 0x65` on it tells which array was hit.)
 *  Base address of the hazard-object array that contained the collision hit. recordHammerHitOnObject writes it
 *  (write16 IX from dispatchBoardCollision); entry_1ea0 reads `ix,(0x6351)` to walk to the hit
 *  record. Only recordHammerHitOnObject/entry_1ea0 touch it. */
export const COLLIDED_OBJECT_BASE = 0x6351; // 16-bit; 0x6352 is its high byte, do not name separately
/** [seen] (= 0x20 on every hit = OBJ_ARRAY_67/64 record stride exactly) Low byte of the hit array's
 *  per-record stride. recordHammerHitOnObject writes E; entry_1ea0 reads it into E and uses DE=0x00:stride as the
 *  per-record IX increment while walking to the hit record. Only these two touch it. */
export const COLLIDED_OBJECT_STRIDE = 0x6353;
/** [seen] (small index set {0,2,3,4,7} live — the record's position in the swept array) Index of
 *  the hit object within its array (= OBJ_SEARCH_COUNT − B, the records already scanned). recordHammerHitOnObject
 *  writes it; entry_1ea0 reads it as the loop count that walks base+index*stride to the hit record
 *  ((0x6354)==0 → skip). Only these two touch it. */
export const COLLIDED_OBJECT_INDEX = 0x6354;
/** [seen] (TWO live values, both observed by write tap and both dereferences seen to move their target byte: 0x6385 INTRO_STEP for 619 frames of cutscene, and 0x6388 BOARD_ADVANCE_STEP for 1597 frames of board advance; 0x0000 when idle) 16-bit INDIRECT pointer (lo,hi): the ADDRESS of the counter the gated tick helper advanceSequenceStepWhenTimerExpires
 *  advances. advanceSequenceStepWhenTimerExpires (ROM 0x306A `ld hl,(0x63c0) / inc (hl)`) loads the WORD stored here and
 *  increments the byte it points at, but only once the 0x6009 gate expires. Setup routines re-point
 *  it — loc_0ae8/loc_0b06 seed 0x6385 (INTRO_STEP) for the cutscene, loc_17b6 seeds 0x6388 for the
 *  how-high render. HOW WE KNOW: the `ld hl,(nn)` indirect load is an unambiguous ROM cite + three
 *  consistent writers. */
export const SEQ_ADVANCE_PTR = 0x63C0;

// ── Sound scheduler ──────────────────────────────────────────────────────────
/** [seen] (base byte {0,1,2,3}, 63 transitions, RUN-2P) 8 per-latch-bit sound trigger counters at 0x6080-0x6087 (ls259.6h). sub_00e0 (ROM 0x00E0, per
 *  NMI) walks them with 0x7D00-0x7D07: non-zero → decrement and assert the bit, zero → deassert.
 *  Game code stores 3 (a 3-frame assert). Per-bit sound names are audio/README.md's, not re-derived. */
export const SND_TRIGGER = 0x6080; // [8]
/** [seen] (own byte {0,1,2,3}, 20 transitions, RUN-2P) Same countdown shape, driving the I8035 sound-CPU interrupt line at 0x7D80 (ROM 0x010E). */
export const SND_IRQ_TRIGGER = 0x6088;
/** [seen] (own byte {0,4,8}, 9 transitions, RUN-1P) Background tune index → 0x7C00 while SND_PRIORITY_FRAMES is 0; held, so the tune loops
 *  (ROM 0x0102). Observed 0x08 (25m theme) from f1395 on board 1. */
export const SND_BGM = 0x6089;
/** [seen] (own byte {0,1,2,6,15}, 9 transitions, RUN-1P) Priority tune index → 0x7C00 while SND_PRIORITY_FRAMES != 0, overriding SND_BGM (ROM 0x0108).
 *  Observed 0x01 (intro) then 0x0F (roar) during the cutscene, 0x02 at level start. */
export const SND_PRIORITY = 0x608A;
/** [seen] (own byte {0,1,2,3}, 40 transitions, RUN-2P) Countdown for SND_PRIORITY; game code stores 3, so a priority tune is a 3-frame pulse
 *  (ROM 0x00FA). Observed writes are 3 then 2,1,0 on consecutive frames. */
export const SND_PRIORITY_FRAMES = 0x608B;

// ── Task scheduler ───────────────────────────────────────────────────────────
/** [seen] (own byte: 33 vals 0..254, 332 transitions, RUN-A) Enqueue pointer — low byte of an address in page 0x60. sub_309f writes [D,E] at 0x6000+TAIL and
 *  advances by 2, wrapping 0xFE→0xC0 (ROM 0x30A3); a full slot silently drops the request. Init 0xC0. */
export const TASK_TAIL = 0x60B0;
/** [seen] (own byte: 33 vals 0..254, 335 transitions, RUN-A) Dequeue pointer, same encoding. The main loop reads (0x6000+HEAD); 0xFF opcode = "no task".
 *  Advances by 2 after dispatch (ROM 0x02BF). Proven: 0xC4→0xC6 the frame after a task ran. */
export const TASK_HEAD = 0x60B1;
/** [seen] (base ring slot's own byte took task opcodes {0xFF free,3,4,5} live, up to 4 active slots; write-tap 0x60C0 + PROBE-SR ring scan) Task ring: 32 slots × 2 bytes [opcode, argument] at 0x60C0-0x60FF. 0xFF opcode = free (boot fills
 *  all 64 bytes 0xFF, ROM 0x0298; the dispatcher writes 0xFF back on consume). Opcode 0 = add-to-
 *  score. Proven by injecting (0,5) and watching P1_SCORE = 000500. */
export const TASK_RING = 0x60C0;

// ── Score & bonus ────────────────────────────────────────────────────────────
/** [seen] (base = the low BCD pair, structurally ALWAYS 0x00 -- DK scores are x100; write-tap 0x60B2 wrote only 0x00. The live score is the NEIGHBOR middle byte 0x60B3 {0x00,0x01,0x37}=100/3700 pts, PROBE-SR -- so the base's own byte was never seen taking a meaningful live value) Player 1 score: 3-byte LITTLE-endian packed BCD (0x60B4 = most-significant pair). Award opcode 0
 *  adds a 3-byte entry from the table at ROM 0x3529 (arg = index). Slot selected by sub_055f
 *  (ROM 0x055F) on 0x600D. Proven: award 5 (+500) landed in 0x60B3, the middle byte. */
export const P1_SCORE = 0x60B2;
/** [seen] (base = low BCD pair, structurally 0x00 for real scores; own byte only {0xAA attract placeholder, then 0x00 at 2P start} -- neither a live score. The live P2 score is the NEIGHBOR 0x60B6 {0x01}=+100 @f7242, TAP-2P) Player 2 score, same 3-byte little-endian BCD format. sub_055f returns 0x60B5 when 0x600D != 0.
 *  Attract-mode placeholder is AA AA AA (ROM template 0x01BA). */
export const P2_SCORE = 0x60B5;
/** [seen] (own byte took the meaningful low-BCD-pair value 0x50 = the '50' of the 007650 default, {0,0x50} RUN-A -- a real nonzero value on this base, UNLIKE the two score bases; format also control-proven: forcing 990500 -> 00 05 99) High score, same format; default 007650 from ROM template 0x01BA. Updated by the downward
 *  MSB-pair-first compare at ROM 0x0540; on a new high, 3 bytes are copied here. Proven: forcing
 *  P1 to 990500 overwrote this with 00 05 99. */
export const HIGH_SCORE = 0x60B8;
/** [seen] (own byte {0,50}, 9 transitions, RUN-2P) The board's starting bonus, held constant for the whole board (denominator for barrel-release
 *  pacing at ROM 0x2C12/0x2C33 and the end-of-board tally). Written only at ROM 0x0F8E. */
export const BONUS_START = 0x62B0;
/** [seen] (own byte: 62 vals 0..80, 61 transitions, RUN-B4) Bonus counter in units of 100 points (on-screen value = BONUS*100). Set at board start to
 *  min(10*LEVEL+40, 80); reaching 0 sets 0x6386=1. Ticks down via two mechanisms: the timed
 *  decrementer (boards 2/3/4, ROM 0x2FCB) or the barrel-release routine (board 1, ROM 0x2CB8). */
export const BONUS = 0x62B1;
/** [seen] (own byte {0,34,42,50}, 13 transitions, RUN-1P) Next BONUS value at which the board's periodic spawn event fires; init to BONUS_START, stepped
 *  down by 8 on each match. ROM 0x2C57 `cp c / sub 0x08 / ld (0x62b2),a`. */
export const BONUS_EVENT_MARK = 0x62B2;
/** [seen] (own byte {0,120}, 9 transitions, RUN-2P) Frames between bonus ticks = max(0xDC - 2*bonus, 0x28); reload value for BONUS_TICK. Computed at
 *  ROM 0x0F97. Measured: L2→100, L3→80, L4→60 frames (metronomic on boards 2/3/4). */
export const BONUS_PERIOD = 0x62B3;
/** [seen] (own byte: 61 vals 0..60, 3636 transitions, RUN-B4) Countdown to the next bonus tick; reloaded from BONUS_PERIOD. ROM 0x2FCE `dec (hl) / ret nz`. */
export const BONUS_TICK = 0x62B4;
/** [seen] (own byte walked the full 0->1->2->3 machine after BONUS reached 0, TAP-BEXP write-tap, boards 2/4) Small state machine (0-3) run by `ld a,(0x6386) / rst 0x28` at ROM 0x1A07; set to 1 by both
 *  bonus-decrement sites the moment BONUS hits 0. */
export const BONUS_EXPIRED_STEP = 0x6386;
/** [seen] (own byte counted the full 0xFF..0x01 in state-2 of the bonus-expired sequence, TAP-BEXP write-tap, boards 2 & 4) Countdown-delay timer of the bonus-expired sequence. CLEARED to 0 by loc_1a15's INIT step
 *  (ROM 0x1A16); state 2 (loc_1a1f) counts it down `dec (hl) / ret nz` (ROM 0x1A22) and advances
 *  BONUS_EXPIRED_STEP to 3 on underflow. */
export const BONUS_EXPIRED_DELAY = 0x6387;
/** [seen] The on-screen BONUS counter's current value — the number the player watches count down, and the
 *  amount awardRemainingBonusToScore pays out at board completion. Seeded from BONUS_START, stepped down in
 *  lockstep with BONUS by both tick sites, rendered by renderBonusDisplay, and reset to 0 at each board build by
 *  buildBoard. Grounded live: 18 distinct values over 66 transitions in a natural attract run (0x00,
 *  0x34-0x39, 0x40-0x49, 0x50), and the values captured at the 6 observed awardRemainingBonusToScore
 *  dispatches (0x47, 0x48, 0x57, 0x60, 0x54, 0x67) each produced exactly the two score payloads the
 *  nibble split predicts. ★ The PACKED-BCD layout is now OBSERVED too (pass 13, caveat discharged): over
 *  99,367 comparable frames spanning BONUS 0..80, BONUS_DISPLAY == BCD(BONUS) with ZERO mismatches, the low
 *  nibble never exceeded 9, and the BCD BORROW is directly visible (0x50->0x49, 0x40->0x39 while the
 *  quantity drops by 1). HONEST FLOOR: a nibble >= 0xA is UNREACHABLE rather than merely unobserved,
 *  because the ROM clamps BONUS_START to 80 — so the encoding is confirmed over the whole reachable range,
 *  not over all 256 byte values. */
export const BONUS_DISPLAY = 0x638c;
/** [seen] (POKED — a one-shot bonus accelerator was needed to REACH the state; the mechanism then ran
 *  unaided) Latch recording that the bonus readout has bottomed out, suppressing re-seeding once the
 *  display reaches zero. GROUNDED live: set once at ROM 0x06AF (pc 0x06B1) on the frame the display steps
 *  0x01 -> 0x00, held 717 frames, and cleared by initBoardState's block clear (pc 0x0F69). ★ CONTROLLED A/B
 *  on its ONLY reader, with the display at 0 in both arms: latch 0 -> the re-seed body ran 5/5; latch 1 ->
 *  it ran 0/2. That difference is the finding. It sat at 0 across 87,880 frames of unaided play, which is
 *  why the accelerator was needed to reach the state at all. */
export const BONUS_DISPLAY_ZEROED = 0x63b8;

// ── Prize / item collection ──────────────────────────────────────────────────
/** [seen] 1 = a prize/item was just collected; set at pickup (edge / airborne collision / rivet),
 *  consumed at landing (entry_1c4f -> loc_1d95 clears it + queues the pickup tune off 25m). Lifecycle
 *  solid; item IDENTITY inferred (alt PRIZE_COLLECTED). */
export const ITEM_COLLECTED = 0x6225;

// ── Object spawn, movement & init scratch ────────────────────────────────────
/** [seen] Base of the 50m board-object records. initBoardState (ROM 0x0F56) copies the template
 *  with `ld hl,0x3D9C / ld de,0x6280 / ld bc,0x0040 / ldir` at ROM 0x0F6F-0x0F79 (verified against
 *  maincpu.bin; the `ldir` is `ed b0`, so the sequence ends at 0x0F79). That is a 64-byte copy, so
 *  the template span is 0x6280-0x62BF and IS heterogeneous: RIVETS_LEFT (0x6290) and BONUS
 *  (0x62B1) are genuinely carved from it. It is the span's only ldir writer.
 *  ★ What is uniform is the FIRST 16 bytes only: 0x6280-0x628F is a stride-8 TWO-record array
 *  (0x6280 and 0x6288), which dispatch50mObjectState selects between by frame parity. Each record:
 *    +0  state (the 4-way selector)
 *    +1  PARK-dwell timer — counted down by the parked arm (0x2227), reloaded to 0x80 by the
 *        state-3 arm's reset (`ld b,0x80` at 0x22B5, inside the reset block 0x22B4-0x22BC)
 *    +2  the object's column — the X that marioReachedTargetColumn (0x2243) compares against
 *    +3  position: a screen Y, larger is lower (grounded in raise50mObjectAndPark.js's
 *        VERTICAL CONVENTION block)
 *    +4  PER-TICK countdown — decremented every pass by the moving arms, reloaded to 4 in state 1
 *        (0x2260) and 2 in state 3 (0x22A9)
 *  An earlier pass-15 draft called the "heterogeneous span" reading REFUTED; that was itself an
 *  over-correction — the span is heterogeneous, the record pair at its head is not. A later draft
 *  then swapped +1 and +4, which would have made this registry contradict all four arm files. */
export const BOARD_OBJ_SCRATCH = 0x6280;
/** [seen] 50m: object-1 reversal timer; loc_2602 decs on even frames, reloads 0x80 + reverses the step
 *  on underflow. Board-2 only. GROUNDED (pass-5 50m real-ROM run, credited board 2, substate 0x0C):
 *  live range 1..128, reload 0x80 (=128) and the dir1 sign-flip both proven on the underflow frame. */
export const M50_OBJ1_REVERSE_TIMER = 0x62a0;
/** [seen] 50m: object-1 signed step-direction latch; only the SIGN is published (to M50_OBJ1_STEP). Board-2 only.
 *  GROUNDED (pass-5 50m run): live signed values {1,2,254,255}; sign flips on the timer underflow. */
export const M50_OBJ1_STEP_DIR = 0x62a1;
/** [seen] 50m: object-2 reversal timer (sub_262f); even-frame `dec`, reload 0xC0 + reverses
 *  M50_OBJ2_STEP_DIR on underflow. Structural sibling of M50_OBJ1_REVERSE_TIMER. Board-2 only.
 *  GROUNDED (pass-5 50m run): live range 1..192, reload 0xC0 (=192) confirmed by the observed max. */
export const M50_OBJ2_REVERSE_TIMER = 0x62a2;
/** [seen] 50m: object-2 signed step-direction latch (sub_262f); published to M50_OBJ2_STEP_POS. Board-2 only.
 *  GROUNDED (pass-5 50m run): live signed values {1,2,254,255}. */
export const M50_OBJ2_STEP_DIR = 0x62a3;
/** [seen] 50m: object-3 reversal timer (sub_2679); even-frame `dec`, reload 0xFF + reverses
 *  M50_OBJ3_STEP_DIR on underflow. Board-2 only. GROUNDED (pass-5 50m run): live range 1..255,
 *  reload 0xFF (=255) confirmed by the observed max. */
export const M50_OBJ3_REVERSE_TIMER = 0x62a5;
/** [seen] 50m: object-3 signed step-direction latch (sub_2679); published to M50_OBJ3_STEP. Board-2 only.
 *  GROUNDED (pass-5 50m run): live signed values {1,2,254,255}. */
export const M50_OBJ3_STEP_DIR = 0x62a6;
/** [seen] Spawn-cadence timer; at 0 sub_27da claims a free 0x6600 slot, seeds it, reloads 0x34; always
 *  decrements. */
export const SPAWN_TIMER = 0x62a7;
/** [seen] Base of the per-board type-0 object-init table (stride 5); loadBoardObjectRecords de-interleaves
 *  type-0 records here, sub_2441/sub_236e consume it. Exact record layout inferred. */
export const OBJ_PARAM_TABLE0 = 0x6300;
/** [seen] Base of the per-board type-1 object-init table (parallel to TABLE0, IY-indexed). */
export const OBJ_PARAM_TABLE1 = 0x6310;
/** [seen] Spawn request; sub_2fcb stores 3 each bonus period, loc_2ea7 tests bit0 -> activates the
 *  object (+0:=1, position/appearance seeded) and clears it to 0. */
export const SPAWN_REQUEST = 0x6396;
/** [seen] One-shot "Mario Y just repositioned" flag; sub_29af sets 1 right after writing MARIO_Y, read
 *  as a gate by sub_2a85/dispatchElevatorRideByColumn, cleared by killMarioAtEndOfLiftTravel
 *  (0x277F) and by loc_2766. */
export const EDGE_REPOSITION_FLAG = 0x6398;
// Periodic object event-request latches raised by raisePeriodicObjectSpawnRequests (board-gated, difficulty-scaled)
// and consumed one-per-frame by their inserters. Two distinct request/consumer chains.
/** [seen] ({0,1}, board-gated) Object-SPAWN request into OBJ_ARRAY_65A0 (the 50m moving
 *  objects), consumed by sub_2523: when 1 and OBJ_SPAWN_TIMER (0x639B) has drained, sub_2523
 *  scans OBJ_ARRAY_65A0 for a free slot, spawns an object, clears this, reloads the timer to
 *  0x7C. Producer: raisePeriodicObjectSpawnRequests. Grounded live vs MAME on 50m: {0,1}, 128-frame rise period,
 *  each rise coincident with the timer at 0. Single producer + single consumer. */
export const OBJ_SPAWN_REQ = 0x639a;
/** [seen] (free-runs 0x7C->0) Reload/cooldown timer gating OBJ_SPAWN_REQ: sub_2523 decrements
 *  it and returns while nonzero, services the spawn only when it hits 0, reloads it to 0x7C
 *  after a spawn. Grounded live vs MAME on 50m (free-runs 0x7C->0, 1455 transitions); pinned 0
 *  on 100m where the request stays stuck. */
export const OBJ_SPAWN_TIMER = 0x639b;
/** [seen] ({0,1}, board-gated) Object-INSERT event-request latch consumed by entry_313c:
 *  when 1 (and a free slot exists in OBJ_ARRAY_64 on 50m) entry_313c activates a slot and
 *  clears it (consume-and-clear); also cleared on board reset (handler_0763). TWO producers
 *  raise it := 1 — raisePeriodicObjectSpawnRequests's difficulty-scaled periodic trigger (50m/100m) and animateFixedHazardAndReleaseFire's
 *  ARM_COUNTER-underflow re-arm (animateFixedHazardAndReleaseFire does not read it back — one reader only). Grounded
 *  live vs MAME: {0,1}, 100m 128-frame rise period, consumed within a frame or two. Reverses
 *  the earlier "0x63xx engine scratch" rejection — single reader, one coherent request role. */
export const EVENT_REQ_313C = 0x63a0;
/** [seen] Per-scan tally of the live (non-empty) records spawnRequestedFireAndRecolorLiveFires counts while sweeping OBJ_ARRAY_64; the
 *  scan returns a caller-skip when it lands on zero. Grounded live: the SOLE writer in the entire ROM is
 *  ROM 0x313C (verified by grep over the frozen translated/ oracle). The own byte took {0,1,2,3,4,5} across
 *  runs and its per-frame write sequences are always contiguous from 0 — attract/1P `0` and `0.1`, board 3
 *  `0.1.2` (2417x), board 2 up to `0.1.2.3.4`, board 4 up to `0.1.2.3.4.5` (946x) — exactly the shape of a
 *  counter incremented once per live record. */
export const OBJ_LIVE_COUNT = 0x63a1;
// 50m published per-object ±step shadows: each dir-latch above is reduced to a signed unit step by
// sub_26e9 (odd frame ±1 / even frame 0) and stored here for the 50m platform/object mover to read.
/** [seen] 50m: object-1's published signed X-step, from sub_26e9 of M50_OBJ1_STEP_DIR (0x62A1). Board-2 only.
 *  GROUNDED (pass-5 50m run): live {0,1,255} — 0 on even frames, ±1 on odd frames (sign follows the dir latch). */
export const M50_OBJ1_STEP = 0x63a3;
/** [seen] 50m: object-2's published -step shadow (negation of M50_OBJ2_STEP_POS, same publisher 0x62A3);
 *  the mover reads this arm when the field/Mario X < 0x80. Board-2 only. GROUNDED (pass-5 50m run):
 *  live {0,1,255}, proven the exact negation of M50_OBJ2_STEP_POS. */
export const M50_OBJ2_STEP_NEG = 0x63a4;
/** [seen] 50m: object-2's published +step shadow, from sub_26e9 of M50_OBJ2_STEP_DIR (0x62A3); the mover
 *  reads this arm when the field/Mario X >= 0x80. Board-2 only. GROUNDED (pass-5 50m run): live {0,1,255},
 *  EXACT byte-for-byte negation of M50_OBJ2_STEP_NEG (pos=255<->neg=1, pos=1<->neg=255, both 0 together). */
export const M50_OBJ2_STEP_POS = 0x63a5;
/** [seen] 50m: object-3's published signed X-step, from sub_26e9 of M50_OBJ3_STEP_DIR (0x62A6). Board-2 only.
 *  GROUNDED (pass-5 50m run): live {0,1,255} — 0 even / ±1 odd. */
export const M50_OBJ3_STEP = 0x63a6;
/** [seen] 50m sprite-object row X-shift delta. On the BOARD==2 arm, entry_03fb/entry_0400 compute
 *  (0x6910)-0x3b (a sprite-object X byte less 0x3b) and store it here; shiftEvenBoardSpriteColumn
 *  (ROM 0x0478) then reads it on the 50m arm and adds it into the X column of the sprite-object block
 *  (SPRITE_OBJ_BLOCK base). An X-shift, NOT a colour delta (the colour repaint is a separate
 *  fall-through after). GROUNDED (pass-5 50m real-ROM run, credited board 2): live on the board-2 arm,
 *  full 0..255 range with 1996 frame-to-frame transitions over the 3994-frame gameplay window. */
export const M50_OBJ_ROW_SHIFT = 0x63b7;

// ── String / object renderer ─────────────────────────────────────────────────
/** [seen] Source char-string pointer (word); walked to a 0x7F terminator, stored back each step. */
export const RENDER_STR_PTR = 0x62a8;
/** [seen] Object-record pointer (word) the renderer reads/writes (sprite fields +7/+8). Grounded live: the
 *  word took 0x6700/0x6720/0x6740/0x6760/0x6780/0x67A0/0x67C0 — OBJ_ARRAY_67 record bases — plus 0x0000
 *  when idle, and equalled the IX register at 46/46 observed stampReleasedBarrelKind dispatches. */
export const RENDER_OBJ_PTR = 0x62aa;
/** [seen] Destination pointer (word); the renderer writes the 4-byte record here (a slot inside
 *  SPRITE_BUFFER, 0x6980+(10-B)*4). */
export const RENDER_DST_PTR = 0x62ac;

// ── Effect subsystem ─────────────────────────────────────────────────────────
/** [seen] Effect state / 4-way rst-0x28 router (sub_1dbd); pickup/hit sites raise it to 1. */
export const EFFECT_STATE = 0x6340;
/** [seen] Effect display-hold countdown; armed 0x40, decremented in place, blanks POPUP_SPRITE on expiry. */
export const EFFECT_TIMER = 0x6341;
/** [seen] Effect select/mode byte; armScorePopupAndSelectAward rra-walks its low bits to pick the setter (bit0/1/2). */
export const EFFECT_SELECT = 0x6342;
/** [seen] Effect param pointer (word); indirect base of the hit record, deref'd by stageAwardPopupAtHitObject. */
export const EFFECT_PARAM_PTR = 0x6343;
/** [seen] Effect-sequence state / 3-way rst-0x28 router (sub_1e96); re-arms EFFECT_STATE on completion. */
export const EFFECT_SEQ_STATE = 0x6345;
/** [seen] Effect-sequence INNER countdown; decremented first each tick, steps the outer when it drains. */
export const EFFECT_SEQ_INNER = 0x6346;
/** [seen] Effect-sequence OUTER countdown; decremented when the inner hits 0, advances EFFECT_SEQ_STATE on 0. */
export const EFFECT_SEQ_OUTER = 0x6347;

// ── Intro cutscene & blink animation ─────────────────────────────────────────
/** [seen] Intro cutscene band count; loc_0b06 seeds 5, loc_0b68 decs per band, (count-1)*16 indexes the
 *  band table (0x38DC). Cutscene-only. */
export const CUTSCENE_BAND_COUNT = 0x638d;
/** [seen] Intro Kong-climb scroll index; runIntroClimbStep seeds 0x1F, walked down as the displaced
 *  video-copy offset (loop while != 0x0A). */
export const INTRO_SCROLL_INDEX = 0x638e;
/** [seen] Phase of Mario's DEATH ANIMATION — the rst-0x28 router index for the 0x127C cluster, reached at
 *  GAME_SUBSTATE 0x0D. RENAMED from BLINK_ANIM_PHASE in pass 13; the old name was wrong twice over.
 *  (1) It claimed the cell "drives the blinkSpritePairOn/Off toggle" — FALSE: 0x639D/0x639E have exactly
 *  five operand references in the whole 16 KB ROM, all inside 0x127F-0x12D7, while blinkSpritePairOn/Off
 *  act on 0x6901/0x6905 off the colour-cycle counter 0x6390. Unrelated subsystems. (2) The behaviour is
 *  not a BLINK at all: all four observed (code, attr) pairs are VISIBLE sprites — tile 0x78 <-> 0x79 with
 *  flipy-only <-> flipx-only, i.e. a 180-degree rotation. Nothing ever turns off.
 *  GROUNDED live in real MAME (pass 13, 136,367 logged frames, positive control ~1/frame): own byte {0,1,2}
 *  over 128 pooled transitions — 88 inside the cluster (2 per episode x 44 episodes) and 40 outside, every
 *  one of them the 2->0 reset by initBoardState's block clear at pc 0x0F69. Writers by PC: 0x1299, 0x12D8,
 *  0x0F69. Value 1 NEVER occurs outside the death substate. ★ NEGATIVE CONTROL: across 42,275 frames of
 *  ordinary play with Mario alive it is 0 on EVERY frame. The animation runs 296 frames, Mario's sprite
 *  cycling four orientations 13 times before settling on tile 0x7A, after which a life is lost (15 deaths,
 *  15 LIVES decrements, none from elsewhere). Named for the EFFECT, not a cause: the bonus-timer-expiry
 *  death reaches the same sequence with MARIO_ACTIVE still 1 (ROM 0x1A2A jumps into the middle of the same
 *  three instructions at 0x19D2, stepping over the MARIO_ACTIVE test), so no cause-based name is true on
 *  every reachable path. "Death" is MAME's own label for the hardware sound line this animation drives
 *  (dkong.cpp:202 "dead"; ROM 0x12A8, the last instruction of beginMarioDeathAnimation, is its sole writer).
 *  Router slot 3 is STRUCTURALLY unreachable — this cell has exactly three writers (inc@0x1298, inc@0x12D7,
 *  block-clear@0x0F69) and none can produce 3 — so it is table padding, not an arm. */
export const DEATH_ANIM_PHASE = 0x639d;
/** [seen] Death-animation ticks remaining: primed to 0x0D (13) at pc 0x129E, decremented at pc 0x12B6 once
 *  per 8-FRAME GATE TICK (not per frame — hence "TICKS"), and at 0 it advances DEATH_ANIM_PHASE. RENAMED
 *  from BLINK_COUNT in pass 13 along with its phase cell. GROUNDED live in real MAME: own byte {0..13},
 *  13 ticks / 14 transitions per episode, identical in 43/43 completed episodes; the 296-frame episode
 *  length falls out of the ROM immediates (0x40 at 0x19D7, 0x08 at 0x12A0/0x12AF, 0x80 at 0x12DA) and
 *  reproduces the measured per-arm fetch counts exactly (704=64x11, 1144=104x11, 1408=128x11).
 *  ★ NEGATIVE CONTROL: identically 0 with ZERO transitions across all 87,142 non-cluster frames.
 *  The seed 13 lives at one ROM byte and is deliberately NOT encoded in the name. */
export const DEATH_ANIM_TICKS_LEFT = 0x639e;
/** [seen] Intro walk pointer A (word); setupIntroCutsceneStep seeds 0x38B4, loc_0b06 advances it to a
 *  0x7F terminator. */
export const INTRO_WALK_PTR_A = 0x63c2;
/** [seen] Intro walk pointer B (word); setupIntroCutsceneStep seeds 0x38CB, loc_0b68 consumes it. */
export const INTRO_WALK_PTR_B = 0x63c4;

// ── State-0 colour cycle ─────────────────────────────────────────────────────
/** [seen] (own byte {0,1}, 30 transitions, RUN-1P) 1 = the colour-cycle frame-counter sweep is currently running. While set, loc_0426 advances the
 *  sweep counter 0x6390 every frame; loc_0413 sets it to 1 at each FRAME wrap (0x601A==0, ROM 0x0423),
 *  and loc_0464 clears it to 0 when the counter finishes its sweep at 0x80 (ROM 0x0468). Its only live
 *  writers are those two colour-cycle sites (+ boot clear) — unshared. CONTROL: forcing 0 mid-sweep
 *  freezes 0x6390; forcing 1 during an idle window starts 0x6390 advancing immediately. (The counter
 *  0x6390 stays hex — it is SHARED with the how-high interlude animation stepper, so a colour-specific
 *  name there would mislead.) */
export const COLOUR_CYCLE_ACTIVE = 0x6391;

// ── Board render — line segments ─────────────────────────────────────────────
/** [seen] First endpoint tile address (word) = sub_2ff0(y,x); column start. */
export const SEG_ADDR1 = 0x63ab;
/** [seen] Second endpoint tile address (word) = sub_2ff0(y2,x2); end-cap write ptr. */
export const SEG_ADDR2 = 0x63ad;
/** [seen] First endpoint x&7 (sub-tile X). */
export const SEG_SUBTILE1 = 0x63af;
/** [seen] Second endpoint x2&7 (sub-tile X). */
export const SEG_SUBTILE2 = 0x63b0;
/** [seen] Segment height |y2-y|; paid down 8px/row by the column drawers. */
export const SEG_HEIGHT = 0x63b1;
/** [seen] Segment run x2-x; its sign gives the ladder/girder slant. */
export const SEG_RUN = 0x63b2;
/** [seen] Record kind / 0xAA terminator / girder-vs-ladder drawer selector. */
export const SEG_KIND = 0x63b3;
/** [seen] First endpoint y&7 (sub-tile Y). */
export const SEG_SUBTILE_Y1 = 0x63b4;
/** [seen] Current stamped tile code; drawGirderSpan/fillTileColumn step it for slant/fill. */
export const SEG_TILE = 0x63b5;

// ── Engine / object scratch (mined from the optimization sweep) ───────────────
/** [seen] (own byte {0,1,5,6,7,10}, union over 5 runs) Record count of the object-list sweep currently being searched, staged for the bounding-box
 *  search entry_2913. Every per-board collision handler stores its sweep length here just before the
 *  search (search25m/50m/75m/100mObjectOverlap, e.g. ROM 0x2884 `ld (0x63b9),a`); on a hit the found-handler
 *  reads it back and recovers the matched record's index as count − B (recordHammerHitOnObject, ROM 0x2846). HOW WE
 *  KNOW: 9 writers all storing a sweep count + one index-recovery reader. The observed set is board-
 *  dependent: 6 appears ONLY on 50m (search50mObjectOverlap sweep 2, 459 sampled frames) and 7 ONLY on
 *  100m (search100mObjectOverlap, 4491 frames). An earlier note listed {0,1,5,10}; that was incomplete
 *  because no run had yet credited boards 2/4 with this cell logged. */
export const OBJ_SEARCH_COUNT = 0x63B9;

// ── Attract-demo input player ────────────────────────────────────────────────
/** [seen] Attract-demo script step index — sole r/w advanceAttractDemoInput. Walks 0 -> 18 then resets to 0 each demo
 *  cycle (observed 3 cycles live), and each advance coincides with a new P1_INPUT. */
export const DEMO_SCRIPT_INDEX = 0x63cc;
/** [seen] Attract-demo per-step countdown — sole r/w advanceAttractDemoInput. Reloaded to a fresh duration at every
 *  DEMO_SCRIPT_INDEX advance, decremented ~every frame (wraps 0..255). */
export const DEMO_SCRIPT_COUNTDOWN = 0x63cd;

// ── ROUTINES ─────────────────────────────────────────────────────────────────
// Every named ROM routine, keyed by entry address (address order). `name` mirrors the
// idiomatic/<name>.js filename (source of truth); `role` is one line on what it does;
// `cert` is the evidence class (code = understood from code, seen = observed under MAME,
// guess = unconfirmed). Metadata for tooling + the external disassembly — not imported by
// the running code (routines call each other directly by name). See docs/names-registry.md.
//
// `entry` — OPTIONAL, and the reason it exists is a real defect, not tidiness. An address
// in this map can be WIRED LIVE as an override (resolveAllIdiomatic, swap_check --all,
// web/worker.js), and the seam dispatches an override as `fn(m)` — ONE argument, the
// Machine. Most idiomatic routines are written machine-shaped and that is the whole story.
// A handful are not: they are PURE functions of their Z80 register inputs
// (`snapYToGirder(x, y, step)`, `tileAddrForPixel(y, x)`, …) because their idiomatic
// callers pass proper arguments and their gates are exhaustive over that pure shape.
// Registering a pure function at a ROM address is a silent corruption: `x` becomes the
// Machine, the rest `undefined`, and the routine degrades to a no-op (or, for 0x3009, an
// infinite loop). `entry` names a SECOND export in the SAME module — the ROM-level ABI
// wrapper that marshals the Z80 registers into the pure function and writes the results
// back — so the address gets a machine-shaped entry point while the pure function stays
// exactly as it is for direct idiomatic callers. Resolvers take the MODULE from `name` and
// the EXPORT from `entry ?? name` (games/dkong/machine.js resolveAllIdiomatic,
// tools/swap_check.mjs). Five entries carry it; every other routine is machine-shaped
// already and must NOT have one.

// --- dkong Class-B hoisted cells / ROM tables / packed value words ([code]) ---
/** START_TASK_P2 (0x0101) — Packed task-ring word loaded into DE for enqueueTask (NOT a memory address): opcode 0x01 = bring-in-player-context, argument 0x01 = player index 1 (pl… [seen] */
export const START_TASK_P2 = 0x0101;
/** RIVET_COL_BASE_RIGHT (0x012b) — Tilemap column-base offset added to VRAM 0x7400 (+5*row) to erase a right-half 100m rivet cell triplet; selected when the slot's low bit is set. NOT a… [seen] */
export const RIVET_COL_BASE_RIGHT = 0x012b;
/** SPRITE_DMA_SETUP_BLOCK (0x0138) — ROM address of the 9-byte i8257 sprite-DMA setup block handed to blitSpritesViaDma each vblank to blit the sprite shadow buffer. [seen] */
export const SPRITE_DMA_SETUP_BLOCK = 0x0138;
/** P1_SCORE_TEMPLATE_ROM (0x01ba) — ROM 9-byte initial score-display template, copied into P1_SCORE by powerOnInit. [seen] */
export const P1_SCORE_TEMPLATE_ROM = 0x01ba;
/** BONUS_DIGIT_TEMPLATE_ROM (0x01bf) — ROM canned digit template fed to renderBcdColumn by runBonusItemValueDisplay for the bonus readout. [seen] */
export const BONUS_DIGIT_TEMPLATE_ROM = 0x01bf;
/** RIVET_COL_BASE_LEFT (0x02cb) — Tilemap column-base offset added to VRAM 0x7400 (+5*row) to erase a left-half 100m rivet cell triplet; selected when the slot's low bit is clear. NOT … [seen] */
export const RIVET_COL_BASE_LEFT = 0x02cb;
/** BCD_RENDER_BYTE_COUNT (0x0304) — BC register immediate (NOT a data address) for the packed-BCD column renderer: B=3 source bytes -> six digits, C=0x04 a dead low-byte marker. Same val… [seen] */
export const BCD_RENDER_BYTE_COUNT = 0x0304;
/** TASK_HANDLER_TABLE (0x0307) — ROM address of the task-scheduler's 7-entry jump table of 16-bit handler addresses, indexed by the doubled task opcode (masked to 5 bits, OFFSET_MASK … [seen] */
export const TASK_HANDLER_TABLE = 0x0307;
/** CREDIT_SCREEN_TASK (0x030c) — Packed task-ring word loaded into DE for enqueueTask (NOT a data address): high byte = screen-text opcode 0x03, low byte = string selector 0x0c (credi… [seen] */
export const CREDIT_SCREEN_TASK = 0x030c;
/** CREDIT_DISPLAY_TASK (0x0400) — Packed task-ring word loaded into DE for enqueueTask (NOT a data address): opcode 0x04 = credit-display refresh, argument 0x00. Same value/meaning in … [seen] */
export const CREDIT_DISPLAY_TASK = 0x0400;
/** MARIO_HITBOX (0x0407) — Packed hitbox half-extents (NOT an address; body comment says so) passed to dispatchBoardCollision: high byte 4 = half-width, low byte 7 = half-height. [seen] */
export const MARIO_HITBOX = 0x0407;
/** BOARD_OPENING_TASK (0x0501) — Packed task-ring word loaded into DE for enqueueTask (NOT a data address): opcode 0x05, argument 0x01 = the board-opening task posted by buildBoard. [seen] */
export const BOARD_OPENING_TASK = 0x0501;
/** OVERLAP_THRESHOLDS_NEUTRAL (0x0508) — Packed per-axis overlap-threshold word (NOT an address): H=5, L=8. Passed in HL to the board overlap-search arm when no left/right direction is held. [seen] */
export const OVERLAP_THRESHOLDS_NEUTRAL = 0x0508;
/** CREDITED_SUBSTATE_TABLE (0x08b6) — ROM address of the credited-game-state 2-entry dispatch table of 16-bit code addresses, indexed by GAME_SUBSTATE (0x600A) doubled with 8-bit wrap. [seen] */
export const CREDITED_SUBSTATE_TABLE = 0x08b6;
/** IN_GAME_SUBSTATE_TABLE (0x0702) — ROM base of the 29-entry in-game sub-state rst-0x28 jump table, indexed base + (2*substate & 0xff) by dispatchInGameSubstate. [seen] */
export const IN_GAME_SUBSTATE_TABLE = 0x0702;
/** PLAYER_CONTEXT_TEMPLATE (0x095e) — ROM address of the 7-byte player-context init template copied verbatim into bytes 1-7 of each player's context record at game start (byte 0 = starting… [seen] */
export const PLAYER_CONTEXT_TEMPLATE = 0x095e;
/** RIVET_TILE_DEST_TABLE (0x0d17) — ROM address of the 8-entry little-endian pointer table of VRAM destination cells stamped with the fixed rivet tile pair (0xB8 then 0xB7) during 100m r… [seen] */
export const RIVET_TILE_DEST_TABLE = 0x0d17;
/** DEATH_ANIM_PHASE_TABLE (0x1283) — ROM address of the 4-entry jump table of 16-bit targets for Mario's death-animation phases, indexed by DEATH_ANIM_PHASE (0x639D) doubled with 8-bit wr… [seen] */
export const DEATH_ANIM_PHASE_TABLE = 0x1283;
/** OVERLAP_THRESHOLDS_DIRECTED (0x1308) — Packed per-axis overlap-threshold word (NOT an address): H=0x13, L=0x08. Passed in HL to the board overlap-search arm when a left/right direction IS h… [seen] */
export const OVERLAP_THRESHOLDS_DIRECTED = 0x1308;
/** BOARD_CLEARED_STEP_TABLE_ODD (0x1623) — ROM address of the 6-entry odd-board (25m/75m) board-advance-interlude step table of 16-bit targets, indexed by BOARD_ADVANCE_STEP (0x6388) doubled wi… [seen] */
export const BOARD_CLEARED_STEP_TABLE_ODD = 0x1623;
/** BOARD_CLEARED_STEP_TABLE_50M (0x1637) — ROM 5-entry table of little-endian target addresses [16a3,16bb,1732,1757,178e] for the 50m (BOARD bit1) board-cleared interlude; indexed by BOARD_ADVA… [seen] */
export const BOARD_CLEARED_STEP_TABLE_50M = 0x1637;
/** RIVET_INTERLUDE_STEP_TABLE (0x1648) — ROM 6-entry inline jump table of little-endian targets for the rivet/100m board interlude sequence; indexed by BOARD_ADVANCE_STEP (0x6388) doubled wit… [seen] */
export const RIVET_INTERLUDE_STEP_TABLE = 0x1648;
/** AIRBORNE_PROBE_RETURN (0x1c08) — ROM CODE-continuation address (not a data cell): return address pushed by loc_1c05 before call 0x2b1c (descent probe) so the callee unwinds back into … [seen] */
export const AIRBORNE_PROBE_RETURN = 0x1c08;
/** AIRBORNE_OVERLAP_SEARCH_RETURN (0x1c23) — ROM CODE-continuation address: return address pushed by loc_1c05 before searchPlayerObjectOverlap on the fall-height trigger frame, so the callee retu… [seen] */
export const AIRBORNE_OVERLAP_SEARCH_RETURN = 0x1c23;
/** BARREL_ROLL_GATE_RETURN (0x2017) — ROM CODE-continuation address: return address pushed by advanceRollingBarrel before call 0x24b4 (bottom-of-playfield gate); consumed/discarded by the … [seen] */
export const BARREL_ROLL_GATE_RETURN = 0x2017;
/** HAMMER_HIT_HANDLER_RETURN (0x283e) — ROM CODE-continuation address: return address pushed by recordHammerHitOnObject before dispatchBoardCollision; the board collision handler unwinds by … [seen] */
export const HAMMER_HIT_HANDLER_RETURN = 0x283e;
/** BOARD_COLLISION_TABLE (0x2874) — ROM 6-entry jump table of little-endian collision-handler addresses, indexed by BOARD (0x6227: 1=25m,2=50m,3=75m,4=100m; 0/5 null guards), doubled wit… [seen] */
export const BOARD_COLLISION_TABLE = 0x2874;
/** LIVE_FIRE_ADVANCE_RETURN (0x31d0) — ROM CODE-continuation address: return address pushed by advanceLiveFires before call 0x3202 (per-object fire advance), which pops it. Manual-stack sea… [seen] */
export const LIVE_FIRE_ADVANCE_RETURN = 0x31d0;
/** FIRE_STATE_MACHINE_RETURN (0x3233) — ROM CODE-continuation address: return bracket pushed by advanceFire before call 0x333d (driveFireLadderClimb heading/collision state machine); two cal… [seen] */
export const FIRE_STATE_MACHINE_RETURN = 0x3233;
/** OPTION_TABLE_ROM (0x3565) — ROM source of the fixed 0xAA (170)-byte option/attract table copied verbatim into work RAM at 0x6100 by decodeDipSwitches at power-on. [seen] */
export const OPTION_TABLE_ROM = 0x3565;
/** BONUS_ITEM_POSITION_TABLE (0x360f) — ROM table of (X,Y) position pairs for the on-board bonus-item sprite; positionBonusItemSprite indexes it by 2*C, entry supplies X then Y stamped into … [seen] */
export const BONUS_ITEM_POSITION_TABLE = 0x360f;
/** STRING_DESCRIPTOR_PTR_TABLE (0x364b) — ROM table of little-endian pointers to string descriptors; drawStringVertical indexes it by the doubled payload (bit7 masked off) to reach a descripto… [seen] */
export const STRING_DESCRIPTOR_PTR_TABLE = 0x364b;
/** INTRO_SETUP_LAYOUT_TABLE (0x380d) — ROM board-layout segment table passed (in DE) to drawBoardLayout by setupIntroCutsceneStep to draw the intro cutscene's step-0 static playfield. Disti… [seen] */
export const INTRO_SETUP_LAYOUT_TABLE = 0x380d;
/** BONUS_DISPLAY_TILE_FRAME (0x384a) — ROM source of the bonus-readout's 18-byte tile frame (6 columns x 3 cells, column stride 0x20) block-copied into video RAM starting at 0x7465 by loc_0… [seen] */
export const BONUS_DISPLAY_TILE_FRAME = 0x384a;
/** INTRO_WALK_TABLE_A_ROM (0x38b4) — ROM intro-walk table A (Kong-climb cutscene); setupIntroCutsceneStep seeds it into INTRO_WALK_PTR_A. A-side sibling of INTRO_WALK_TABLE_B_ROM. [seen] */
export const INTRO_WALK_TABLE_A_ROM = 0x38b4;
/** SPRITE_BASE_FIGURE_ROM (0x385c) — ROM ten-record "base figure" sprite-object template; stamped into SPRITE_OBJ_BLOCK then X-shifted +0x44 by the recapture/animation routines. [seen] */
export const SPRITE_BASE_FIGURE_ROM = 0x385c;
/** SPRITE_OBJECT_BLOCK_TEMPLATE (0x388c) — ROM base of the fixed 40-byte (0x28 = ten 4-byte records) sprite-object block template reloaded into SPRITE_OBJ_BLOCK via loadSpriteObjectBlock; same … [seen] */
export const SPRITE_OBJECT_BLOCK_TEMPLATE = 0x388c;
/** INTRO_WALK_TABLE_B_ROM (0x38cb) — ROM intro-walk table B (per-step signed-Y-delta list); setupIntroCutsceneStep seeds it into INTRO_WALK_PTR_B and loc_0b68 walks it. [seen] */
export const INTRO_WALK_TABLE_B_ROM = 0x38cb;
/** INTRO_BEAT_LAYOUT_TABLE (0x392c) — ROM board-layout segment table passed (in DE) to drawBoardLayout by loc_0b06 at the intro cutscene's terminal beat (step 4). Distinct from the step-0 … [seen] */
export const INTRO_BEAT_LAYOUT_TABLE = 0x392c;
/** SPRITE_OBJ_ANIM_FRAME_TABLE (0x3932) — ROM base of a table of 40-byte sprite-object animation-frame records (ten 4-byte sprite records each). advanceBarrelRelease reads a sub-counter and co… [seen] */
export const SPRITE_OBJ_ANIM_FRAME_TABLE = 0x3932;
/** OBJ_ANIM_STRING_BASE (0x39aa) — ROM base of the object animation-string walked via the object walk pointer. loc_2e9c rewinds the walk pointer here on the string terminator (and fires… [seen] */
export const OBJ_ANIM_STRING_BASE = 0x39aa;
/** SPRITE_ANIM_FIGURE_A_ROM (0x39cf) — ROM sprite animation figure A, one of the two figures the rate-limited animation sequence alternates (twin of SPRITE_ANIM_FIGURE_B_ROM). [seen] */
export const SPRITE_ANIM_FIGURE_A_ROM = 0x39cf;
/** SPRITE_ANIM_FIGURE_B_ROM (0x39f7) — ROM sprite animation figure B, the alternate figure of SPRITE_ANIM_FIGURE_A_ROM. [seen] */
export const SPRITE_ANIM_FIGURE_B_ROM = 0x39f7;
/** BOARD_ADVANCE_INTERLUDE_SPRITE_FRAME (0x3a1f) — ROM base of this board-advance interlude step's ten-record (40-byte) sprite-object frame, copied over SPRITE_OBJ_BLOCK by loc_186f when SUBSTATE_TIMER… [seen] */
export const BOARD_ADVANCE_INTERLUDE_SPRITE_FRAME = 0x3a1f;
/** HOWHIGH_GIRDER_BLOCK0_SEG_ROM (0x3a47) — ROM girder/ladder layout-segment table for how-high tile block 0 (paired with HOWHIGH_GIRDER_BLOCK0_VRAM). [seen] */
export const HOWHIGH_GIRDER_BLOCK0_SEG_ROM = 0x3a47;
/** HOWHIGH_TILE_BLOCK2_SEG_ROM (0x3a4d) — ROM layout-segment table for how-high tile block 2. [seen] */
export const HOWHIGH_TILE_BLOCK2_SEG_ROM = 0x3a4d;
/** HOWHIGH_TILE_BLOCK3_SEG_ROM (0x3a53) — ROM layout-segment table for how-high tile block 3. [seen] */
export const HOWHIGH_TILE_BLOCK3_SEG_ROM = 0x3a53;
/** HOWHIGH_TILE_BLOCK4_SEG_ROM (0x3a59) — ROM layout-segment table for how-high tile block 4. [seen] */
export const HOWHIGH_TILE_BLOCK4_SEG_ROM = 0x3a59;
/** INTERLUDE_LAYOUT_SEGMENT_TABLE (0x3a5f) — ROM board-layout line-segment table for the between-boards interlude scene; loc_1880 hands it to drawBoardLayout (via regs.de) on the single frame the… [seen] */
export const INTERLUDE_LAYOUT_SEGMENT_TABLE = 0x3a5f;
/** BOARD_SEQ_RESTART_L5_ROM (0x3a73) — ROM head of the L5+ board-order group; on the 0x7F terminator BOARD_SEQ_PTR reloads here so levels 5+ repeat forever. [seen] */
export const BOARD_SEQ_RESTART_L5_ROM = 0x3a73;
/** FIRE_Y_OFFSET_TABLE (0x3a7a) — ROM table of per-frame Y offsets added to a fire's working Y to produce OBJ_Y in advanceFire's publish step; indexed by a record field (OBJ_Y_OFFSET_I… [seen] */
export const FIRE_Y_OFFSET_TABLE = 0x3a7a;
/** WALK_PATH_TABLE_342C (0x3a8c) — ROM scripted position-walk (waypoint) table for the loc_342c object walker: a fresh walk (saved pointer 0) aims here and stamps X seed 38, then the sh… [seen] */
export const WALK_PATH_TABLE_342C = 0x3a8c;
/** WALK_PATH_TABLE_3478 (0x3aac) — ROM scripted position-walk path table for the loc_3478 object walker (twin of loc_342c but its OWN table); a fresh walk aims here and picks direction … [seen] */
export const WALK_PATH_TABLE_3478 = 0x3aac;
/** OBJ_POS_TABLE_MARIOX_CLEAR (0x3ac4) — ROM table of 2-byte (X,Y) position templates used by loc_34b9 when MARIO_X bit7 is CLEAR (Mario in the left screen half); the entry is chosen by SPIN_… [seen] */
export const OBJ_POS_TABLE_MARIOX_CLEAR = 0x3ac4;
/** OBJ_POS_TABLE_MARIOX_SET (0x3ad4) — ROM table of 2-byte (X,Y) position templates used by loc_34b9 when MARIO_X bit7 is SET (right screen half); companion to 0x3ac4, same layout, entry ch… [seen] */
export const OBJ_POS_TABLE_MARIOX_SET = 0x3ad4;
/** BOARD_LAYOUT_TABLE_25M (0x3ae4) — ROM board-1 (25m girders) data table, dual-consumed: setup25mGirderBoard passes it (regs.de) to loc_0cc6/drawBoardLayout as line-segments, and loadBoa… [seen] */
export const BOARD_LAYOUT_TABLE_25M = 0x3ae4;
/** BOARD_LAYOUT_TABLE_50M (0x3b5d) — ROM board-2 (50m conveyors) layout/object-record data table; drawn via loc_0cc6 (setup50mConveyorBoard sets regs.de=0x3b5d inline) and read as object-… [seen] */
export const BOARD_LAYOUT_TABLE_50M = 0x3b5d;
/** BOARD_LAYOUT_TABLE_75M (0x3be5) — ROM board-3 (75m elevators) layout/object-record data table; drawn via loc_0cc6 (setUp75mBoard sets regs.de=0x3be5 inline) and read as object-init rec… [seen] */
export const BOARD_LAYOUT_TABLE_75M = 0x3be5;
/** BOARD_LAYOUT_TABLE_RIVET (0x3c8b) — ROM 100m-rivet layout table (board 4 and any BOARD past the first three / board 0); buildBoard's rivet arm hands it to loc_0cc6, and loadBoardObjectRe… [seen] */
export const BOARD_LAYOUT_TABLE_RIVET = 0x3c8b;
/** HOW_HIGH_CLIMB_FIGURE_TABLE (0x3cf0) — ROM table of 4-byte climbing-figure sprite records (3 bytes read, 1 skipped) painted onto the 'HOW HIGH CAN YOU GET?' girder stack by buildHowHighScre… [seen] */
export const HOW_HIGH_CLIMB_FIGURE_TABLE = 0x3cf0;
/** ANIM_TILE_FILL_TABLE (0x3d08) — ROM [count, dest_lo, dest_hi] VRAM tile-fill span table (zero-count terminated) walked by loc_07cb's timed-animation substate to fill tile 0xb0 across… [seen] */
export const ANIM_TILE_FILL_TABLE = 0x3d08;
/** BOARD_OBJ_SCRATCH_TEMPLATE_ROM (0x3d9c) — ROM 0x40-byte source of the per-board object-scratch initializer, copied into BOARD_OBJ_SCRATCH (0x6280) by initBoardState. [seen] */
export const BOARD_OBJ_SCRATCH_TEMPLATE_ROM = 0x3d9c;
/** BOARD_OVERLAP_DISPATCH_TABLE (0x3e8d) — 6-entry inline jump table (base 0x3e8d, immediately after the loc_3e88 dispatch code) indexed by BOARD, vectoring to each board's object-overlap colli… [seen] */
export const BOARD_OVERLAP_DISPATCH_TABLE = 0x3e8d;
/** BOARD_RECORD_CHECKSUM_ROM (0x3f0c) — ROM base of 6 program bytes summed mod 256 (seed 0x5e) by loadBoardObjectRecords; sum==0 vs nonzero selects the OBJ_PARAM_TABLE1 (second group) base p… [seen] */
export const BOARD_RECORD_CHECKSUM_ROM = 0x3f0c;
/** BONUS_ITEM_POS_DIVIDER (0x6030) — [seen] Frame divider between grid-position steps in runBonusItemValueDisplay: reloaded to 0x0a, decremented each frame a lateral input (P1_INPUT & 0x0… [code] */
export const BONUS_ITEM_POS_DIVIDER = 0x6030;
/** BONUS_ITEM_SPRITE_TOGGLE (0x6031) — [seen] Two-state sprite-source toggle for the bonus-item animation: flipped 0<->1 each ANIM_TIMER expiry to select source = SLOT_PTR+3 (live slot spri… [code] */
export const BONUS_ITEM_SPRITE_TOGGLE = 0x6031;
/** BONUS_ITEM_ANIM_TIMER (0x6032) — [seen] Bonus-item sprite-animation countdown in runBonusItemValueDisplay: armed 0x10, decremented per frame; on expiry it flips SPRITE_TOGGLE, re-rend… [code] */
export const BONUS_ITEM_ANIM_TIMER = 0x6032;
/** BONUS_ITEM_VALUE (0x6033) — [seen] Decrementing point value shown by runBonusItemValueDisplay: initialised 0x1e, decremented one on each DISPLAY_TIMER expiry; at 0 the item is to… [code] */
export const BONUS_ITEM_VALUE = 0x6033;
/** BONUS_ITEM_DISPLAY_TIMER (0x6034) — [seen] Display-rate countdown gating the value step in runBonusItemValueDisplay: armed 0x3e, decremented per frame; on 0 it reloads 0x3e and decrement… [code] */
export const BONUS_ITEM_DISPLAY_TIMER = 0x6034;
/** BONUS_ITEM_POS_INDEX (0x6035) — [seen] Grid-position index (0..0x1d) of the bonus item in runBonusItemValueDisplay: stepped by held left/right input via POS_DIVIDER, fed to positionB… [code] */
export const BONUS_ITEM_POS_INDEX = 0x6035;
/** BONUS_ITEM_VIDEO_PTR (0x6036) — [seen] 16-bit video-RAM write pointer for the bonus-item value column in runBonusItemValueDisplay: init VIDEO_BASE 0x75e8, walked +/-0x20 as the colum… [code] */
export const BONUS_ITEM_VIDEO_PTR = 0x6036;
/** BONUS_ITEM_SLOT_PTR (0x6038) — [seen] 16-bit pointer to the current player's slot record found by the 0x22-stride scan (key = rotl8(ACTIVE_PLAYER_INDEX)+1) over PLAYER_SLOT_RECORDS … [code] */
export const BONUS_ITEM_SLOT_PTR = 0x6038;
/** BONUS_ITEM_SLOT_COL_PTR (0x603a) — [seen] 16-bit destination pointer (SLOT_PTR-0x0d) in runBonusItemValueDisplay: on teardown the 0x0c-byte video value column (walked from VIDEO_BASE by… [code] */
export const BONUS_ITEM_SLOT_COL_PTR = 0x603a;
/** SND_TRIGGER_EFFECT (0x6085) — [seen] Slot 5 of the 8-entry SND_TRIGGER latch array (base 0x6080, ls259.6h): the score-popup/item effect sound. stampScorePopupSprite stores 3 to ass… [code] */
export const SND_TRIGGER_EFFECT = 0x6085;
/** OPTION_TABLE_BASE (0x6100) — [code] Work-RAM base of the 0xaa-byte option/attract config table copied verbatim from ROM 0x3565 at power-on by decodeDipSwitches (ldir, spans 0x6100… [code] */
export const OPTION_TABLE_BASE = 0x6100;
/** SCORE_SORT_TABLE_KEY (0x61a5) — [seen] Compare anchor (HL start) for loc_13ca's descending high-score bubble sort: the 3-byte little-endian score key of the record one 0x22-stride sl… [code] */
export const SCORE_SORT_TABLE_KEY = 0x61a5;
/** SCORE_SORT_DIGITS (0x61b1) — [seen] Base of the 21-byte display field of loc_13ca's staging high-score record: 6 unpacked BCD digits (MS first) + 14 blank tiles (0x10) + a 0x3f te… [code] */
export const SCORE_SORT_DIGITS = 0x61b1;
/** SCORE_SORT_TAG (0x61c6) — [seen] Player-tag byte of loc_13ca's staging record: the A-register tag stored here first (before the game-active guard); sits between the display dig… [code] */
export const SCORE_SORT_TAG = 0x61c6;
/** SCORE_SORT_STAGING_KEY (0x61c7) — [seen] 3-byte packed-BCD score key of the NEW staging record in loc_13ca: ldir-copied from the live score pointer (HL), then used as the DE compare/sw… [code] */
export const SCORE_SORT_STAGING_KEY = 0x61c7;
/** MARIO_CLIMB_TOGGLE (0x6219) — [seen] Mario climb-state byte in the climb region (adjacent to CLIMB_FLAG 0x621a, MARIO_CLIMB_LIMIT_A/B 0x621b/c): cleared to 0 by endClimbAtLadderLim… [code] */
export const MARIO_CLIMB_TOGGLE = 0x6219;
/** CLIMB_CENTERING_PHASE (0x6222) — [seen] Shared two-phase ladder-centering toggle: advanceClimbStep XORs it 0<->1 each climb step to gate the centering arm vs the frame-select/limit ar… [code] */
export const CLIMB_CENTERING_PHASE = 0x6222;
/** FIXED_HAZARD_PRESCALER (0x62b8) — 4-frame prescaler of the fixed-hazard/fire machine (animateFixedHazardAndReleaseFire): decremented each qualifying pass, returns until underflow, then… [seen] */
export const FIXED_HAZARD_PRESCALER = 0x62b8;
/** FIXED_HAZARD_ARM_COUNTER (0x62ba) — Bit1-arm down-counter of the fixed-hazard/fire machine (animateFixedHazardAndReleaseFire): decremented on the bit1-set arm; on underflow it resets PHA… [seen] */
export const FIXED_HAZARD_ARM_COUNTER = 0x62ba;
/** BARREL_DIFFICULTY_LATCH (0x6348) — One-way barrel behavior/difficulty-mode latch (0=simple/default, nonzero=difficulty-graded). retireBarrelIntoOilDrum sets it to 1 one-way on the first… [seen] */
export const BARREL_DIFFICULTY_LATCH = 0x6348;
/** PALETTE_ANIM_TIMER (0x638a) — Countdown timer of loc_07cb's timed palette-pattern animation sub-state, paired with 0x638b. 0 arms a fresh 0x60-frame run; otherwise ticks down; on r… [seen] */
export const PALETTE_ANIM_TIMER = 0x638a;
/** PALETTE_ANIM_PATTERN (0x638b) — Rotating pattern byte paired with PALETTE_ANIM_TIMER (loc_07cb): each active frame its top two bits are streamed into the write-only palette latches 0… [seen] */
export const PALETTE_ANIM_PATTERN = 0x638b;
/** BARREL_RELEASE_ARMED (0x6392) — 25m barrel-release 'a release is armed this pass' flag (bit0). armBarrelRelease raises it to 1 on entry; driveBarrelRelease reads bit0 to decide wheth… [seen] */
export const BARREL_RELEASE_ARMED = 0x6392;
/** FIRE_SWEEP_INDEX (0x63a2) — Loop-counter cell for advanceLiveFires' per-frame fire-array sweep: zeroed at sweep start, re-read from memory and incremented once per iteration (OBJ… [seen] */
export const FIRE_SWEEP_INDEX = 0x63a2;
/** CLIMB_FIGURE_INDEX (0x63a7) — Index into the ROM climb-figure record table (0x3cf0, 4-byte records, <<2) for the 'HOW HIGH' screen (buildHowHighScreen): reset to 0, incremented onc… [seen] */
export const CLIMB_FIGURE_INDEX = 0x63a7;
/** CLIMB_FIGURE_WALK_PTR (0x63a8) — 16-bit VRAM write pointer (word cell 0x63a8/0x63a9) for the climbing figures on the 'HOW HIGH' screen (buildHowHighScreen): seeded to 0x76dc, each row… [seen] */
export const CLIMB_FIGURE_WALK_PTR = 0x63a8;
/** SPRITE_OBJ_REC4_CODE (0x6919) — Byte at SPRITE_OBJ_BLOCK(0x6908)+0x11 = sprite-object block record 4's code byte (test equivalence-1880 pins REC4_CODE=SPRITE_OBJ_BLOCK+0x11==0x6919).… [seen] */
export const SPRITE_OBJ_REC4_CODE = 0x6919;
/** MARIO_SPRITE_Y (0x694f) — Y byte of Mario's sprite record = MARIO_SPRITE_RECORD(0x694c) + SPRITE_Y(0x03) (already an export at 0x694c; test equivalence-2259 treats 0x694f as MA… [seen] */
export const MARIO_SPRITE_Y = 0x694f;
/** BONUS_COUNTDOWN_SPRITES (0x69a8) — Base of the 25m bonus-countdown sprite group: four 4-byte sprite records (0x10 bytes), block-copied from ROM 0x3ddc at board build (seed25mBoardObject… [seen] */
export const BONUS_COUNTDOWN_SPRITES = 0x69a8;
/** M50_OBJ2_SPRITE_PAIR (0x69ec) — Base of 50m object-2's mirrored sprite-code record (loc_264c): HL=this base is passed to loc_26a6 every 32nd frame to advance the pair; low cell base+… [seen] */
export const M50_OBJ2_SPRITE_PAIR = 0x69ec;
/** M50_OBJ2_SPRITE_PAIR_LOW (0x69ed) — Low cell of 50m object-2's mirrored sprite-code pair (M50_OBJ2_SPRITE_PAIR base+1): on the 32nd-frame arm loc_264c re-stamps it from the high cell wit… [seen] */
export const M50_OBJ2_SPRITE_PAIR_LOW = 0x69ed;
/** M50_OBJ3_SPRITE_PAIR_BASE (0x69f4) — [seen] 50m board: base/anchor for object-3's mirrored sprite tile-code counter PAIR inside SPRITE_BUFFER. loc_268d loads HL=0x69f4 and calls loc_26a6,… [code] */
export const M50_OBJ3_SPRITE_PAIR_BASE = 0x69f4;
/** HAMMER_OBJ2_SPRITE_RECORD (0x6a1c) — [seen] 4-byte sprite-shadow record (X,code,attr,Y) in SPRITE_BUFFER for the SECOND hammer object (OBJ_PAIR_6680's second record, base 0x6690). driveHa… [code] */
export const HAMMER_OBJ2_SPRITE_RECORD = 0x6a1c;
/** CUTSCENE_SPRITE_RECORD (0x6a20) — [seen] 4-byte sprite-shadow record (X,code,attr,Y) in SPRITE_BUFFER reused by between-board cutscene tableaus. spawnInterludeHeart seeds it 80/76/09/2… [code] */
export const CUTSCENE_SPRITE_RECORD = 0x6a20;
/** CUTSCENE_SPRITE_RECORD_2 (0x6a24) — [seen] Second 4-byte cutscene sprite-shadow record in SPRITE_BUFFER (adjacent to CUTSCENE_SPRITE_RECORD 0x6a20). loc_1880 (the 'how high' board-advanc… [code] */
export const CUTSCENE_SPRITE_RECORD_2 = 0x6a24;
/** CUTSCENE_SPRITE_2_CODE (0x6a25) — [seen] The +1 (sprite-code) field of CUTSCENE_SPRITE_RECORD_2 (0x6a24). loc_1880 writes it (=0x39) when staging the 7F/39/01/D8 record; runRivetBoardF… [code] */
export const CUTSCENE_SPRITE_2_CODE = 0x6a25;
/** OBJ_66A0_SPRITE_RECORD (0x6a28) — [seen] 4-byte sprite-shadow record in SPRITE_BUFFER mirroring OBJ_RECORD_66A0's first 4 bytes (X/code/attr/Y). loc_11fa scatters a 6-byte source into … [code] */
export const OBJ_66A0_SPRITE_RECORD = 0x6a28;
/** OBJ_66A0_SPRITE_CODE (0x6a29) — [seen] The +1 (sprite-code) field of OBJ_66A0_SPRITE_RECORD (0x6a28). animateFixedHazardAndReleaseFire stamps the fixed-hazard sprite byte here (0x40 … [code] */
export const OBJ_66A0_SPRITE_CODE = 0x6a29;
/** TILEMAP_BASE (0x7400) — [seen] Base of the 32x32 tilemap video RAM (0x7400-0x77FF; 0x400 cells, row stride 0x20). tileAddrForPixel computes 0x7400 + row*32 + col; clearTilema… [code] */
export const TILEMAP_BASE = 0x7400;
/** PLAYFIELD_TOP (0x7404) — [seen] Top-left cell of the central 28-column tilemap playfield interior (TILEMAP_BASE + 4). clearPlayfieldAndSprites blanks 32 rows x 28 cols startin… [code] */
export const PLAYFIELD_TOP = 0x7404;
/** BONUS_READOUT_TILE_BASE (0x7465) — [seen] First video-RAM cell of the on-screen bonus readout's tile frame. loc_062a stamps 18 bytes from ROM table 0x384a here (6 columns x 3 cells, str… [code] */
export const BONUS_READOUT_TILE_BASE = 0x7465;
/** LEVEL_UNITS_CELL (0x74a3) — [seen] Tilemap cell holding the units digit of the on-screen level number. drawLivesAndLevel decimal-splits LEVEL and writes the units tile here (tens… [code] */
export const LEVEL_UNITS_CELL = 0x74a3;
/** CREDIT_DIGITS_CELL (0x74bf) — [seen] Tilemap cursor for the 'CREDIT nn' count: high digit lands here, low digit one tilemap row UP (0x74bf-0x20, DE step 0xffe0). drawCreditDisplay … [code] */
export const CREDIT_DIGITS_CELL = 0x74bf;
/** LEVEL_TENS_CELL (0x74c3) — [seen] Tilemap cell holding the tens digit of the on-screen level number (paired with LEVEL_UNITS_CELL 0x74a3). drawLivesAndLevel writes the tens tile… [code] */
export const LEVEL_TENS_CELL = 0x74c3;
/** BONUS_READOUT_LOW_DIGIT_CELL (0x74c6) — [seen] Low (units) digit cell of the two-digit bonus readout field (inside the BONUS_READOUT_TILE_BASE frame; high digit one screen column later at 0x… [code] */
export const BONUS_READOUT_LOW_DIGIT_CELL = 0x74c6;
/** P2_INDICATOR_COLUMN_BASE (0x74e0) — [seen] Video-RAM column base of player 2's on-screen '2UP' indicator column. draw2UpLabel stamps '2'/'U'/'P' at 0x74e0, -0x20, -0x40 (ascending); sele… [code] */
export const P2_INDICATOR_COLUMN_BASE = 0x74e0;
/** TWO_DIGIT_FIELD_HIGH_CELL (0x74e6) — VRAM tilemap cell that stampTwoDigitField writes with the HIGH (tens) digit tile of its two-digit on-screen field; the low-digit partner is one screen… [seen] */
export const TWO_DIGIT_FIELD_HIGH_CELL = 0x74e6;
/** SCORE_VRAM_COLUMN_P2 (0x7521) — Destination VRAM column loc_056b selects (via IX) when its zero/nonzero selector is nonzero — player 2's score/counter column; the zero selector picks… [seen] */
export const SCORE_VRAM_COLUMN_P2 = 0x7521;
/** BONUS_ITEM_VALUE_ONES_CELL (0x7552) — VRAM tilemap cell holding the ones digit of the decrementing bonus-item point value in runBonusItemValueDisplay (VALUE counts down from 0x1E; split in… [seen] */
export const BONUS_ITEM_VALUE_ONES_CELL = 0x7552;
/** BONUS_ITEM_VALUE_TENS_CELL (0x7572) — VRAM tilemap cell holding the tens digit of the decrementing bonus-item point value in runBonusItemValueDisplay. [seen] */
export const BONUS_ITEM_VALUE_TENS_CELL = 0x7572;
/** BONUS_ITEM_VALUE_COL_FLOOR_SENTINEL (0x7588) — Floor sentinel of the bonus-item value's descending video-column walk (0x60 below the column top 0x75e8): when VIDEO_PTR already equals this address t… [seen] */
export const BONUS_ITEM_VALUE_COL_FLOOR_SENTINEL = 0x7588;
/** INTRO_CUTSCENE_TILE_C (0x75aa) — Third of three fixed VRAM tiles stamped by setupIntroCutsceneStep in the opening Kong-climb intro cutscene setup; stamped with tile 0xD4 (A and B get … [seen] */
export const INTRO_CUTSCENE_TILE_C = 0x75aa;
/** HOW_HIGH_GIRDER_VRAM_BASE (0x75bc) — Base VRAM cell where buildHowHighScreen begins the descending girder-stack tile fill for the 'HOW HIGH CAN YOU GET?' screen. [seen] */
export const HOW_HIGH_GIRDER_VRAM_BASE = 0x75bc;
/** BLINK_COLOR_COLUMN_TOP (0x75c4) — Top cell of the shared 3-cell descending colour-cycle VRAM column (stride 0x20 -> 0x75c4/0x75e4/0x7604): paintColorColumnAndHoldBlink (the blink drive… [seen] */
export const BLINK_COLOR_COLUMN_TOP = 0x75c4;
/** BONUS_ITEM_VALUE_COLUMN_TOP (0x75e8) — Top of the bonus-item value's descending video column in runBonusItemValueDisplay; VIDEO_PTR is seeded here on init and on wrap, and the exit copy rea… [seen] */
export const BONUS_ITEM_VALUE_COLUMN_TOP = 0x75e8;
/** BONUS_ITEM_VALUE_COL_CEILING_SENTINEL (0x7608) — Ceiling sentinel of the bonus-item value's video-column walk (column top 0x75e8 + 0x20): when the upward advance (cur+0x20) reaches this address the p… [seen] */
export const BONUS_ITEM_VALUE_COL_CEILING_SENTINEL = 0x7608;
/** COLOR_COLUMN_A_TOP (0x7623) — Top cell of decorative colour column A (paired with column B at 0x7583) in the descending colour-cycle fill; painted by runRivetColorCycleBlink (base … [seen] */
export const COLOR_COLUMN_A_TOP = 0x7623;
/** INTRO_CUTSCENE_TILE_B (0x7663) — Second of three fixed VRAM tiles stamped by setupIntroCutsceneStep (value 0x10) in the intro cutscene setup. [seen] */
export const INTRO_CUTSCENE_TILE_B = 0x7663;
/** INTRO_CUTSCENE_TILE_A (0x76a3) — First of three fixed VRAM tiles stamped by setupIntroCutsceneStep (value 0x10) in the intro cutscene setup. [seen] */
export const INTRO_CUTSCENE_TILE_A = 0x76a3;
/** INTERLUDE_TILE_BLOCK_TOPLEFT (0x76c6) — Top-left VRAM start cell of the 70-tile (5x14) descending tile fill loc_1880 hands to loc_1826 when building the next between-boards interlude arrival… [seen] */
export const INTERLUDE_TILE_BLOCK_TOPLEFT = 0x76c6;
/** GAMEOVER_BANNER_TOPLEFT_2P (0x76d3) — Top-left VRAM cell of the game-over banner 5x14 tile block at its one-column-left (2-player) position: used directly by loc_1344 (the this-player/othe… [seen] */
export const GAMEOVER_BANNER_TOPLEFT_2P = 0x76d3;
/** GAMEOVER_BANNER_TOPLEFT_1P (0x76d4) — Top-left VRAM cell of the game-over banner 5x14 tile block at its default 1-player position; losePlayer1Life fills 70 tiles from here (shifting one co… [seen] */
export const GAMEOVER_BANNER_TOPLEFT_1P = 0x76d4;
/** HOW_HIGH_CLIMB_FIGURE_VRAM_START (0x76dc) — Initial VRAM walk-pointer value seeded into CLIMB_FIGURE_WALK_PTR (0x63a8) for the small climbing figure drawn on each girder of the 'HOW HIGH' screen… [seen] */
export const HOW_HIGH_CLIMB_FIGURE_VRAM_START = 0x76dc;
/** P1_INDICATOR_COLUMN_BASE (0x7740) — Video-RAM tilemap (0x7400-0x77ff) column-base cell of player-1's top-of-screen indicator/score column. selectPlayerIndicatorColumnBase returns it for … [seen] */
export const P1_INDICATOR_COLUMN_BASE = 0x7740;
/** P1_SCORE_COLUMN_BASE (0x7781) — Video-RAM tilemap column base for player-1's packed-BCD counter/score render, chosen by loc_056b when the selector is zero (nonzero/P2 twin 0x7521). D… [seen] */
export const P1_SCORE_COLUMN_BASE = 0x7781;
/** RESERVE_LIVES_MARKER_BASE (0x7783) — Bottom video-RAM tilemap cell of the reserve-lives marker column. drawLivesAndLevel blanks six slots upward from here (TILE_BLANK 0x10) then stamps on… [seen] */
export const RESERVE_LIVES_MARKER_BASE = 0x7783;
/** DMA_CH0_ADDR (0x7800) — i8257 DMA channel-0 memory-address register (board output, not work RAM); channel 0 = sprite-shadow-buffer source. Written twice (lo then hi) per the … [seen] */
export const DMA_CH0_ADDR = 0x7800;
/** DMA_CH0_COUNT (0x7801) — i8257 DMA channel-0 terminal-count register (board output); written lo-then-hi. Paired with the channel-0 address for the sprite-buffer source. [seen] */
export const DMA_CH0_COUNT = 0x7801;
/** DMA_CH1_ADDR (0x7802) — i8257 DMA channel-1 memory-address register (board output); channel 1 = sprite-RAM destination. Written lo-then-hi. [seen] */
export const DMA_CH1_ADDR = 0x7802;
/** DMA_CH1_COUNT (0x7803) — i8257 DMA channel-1 terminal-count register (board output); written lo-then-hi. Paired with the channel-1 address for the sprite-RAM destination. [seen] */
export const DMA_CH1_COUNT = 0x7803;
/** DMA_MODE (0x7808) — i8257 mode-set register (board output); written first in the 9-byte setup block (DMA_PROGRAM_PORTS), which also resets the controller's address byte f… [code] */
export const DMA_MODE = 0x7808;
/** IN1_PORT (0x7c80) — Hardware input port IN1 (read): player-2 joystick/button port, read only in cocktail mode when ACTIVE_PLAYER_INDEX is nonzero. Sibling of IN0=0x7c00 (… [seen] */
export const IN1_PORT = 0x7c80;
/** IN0_PORT (0x7c00) — Hardware input port IN0 (read): player-1 joystick + jump button. Read device at the same address as the write-side SOUND_TUNE_LATCH (read and write are different devices). [seen] */
export const IN0_PORT = 0x7c00;
/** IN2_PORT (0x7d00) — Hardware input port IN2 (read): coin (bit7) + START1/START2 (bits2/3); the read also kicks the watchdog (dkong_in2_r). Read device at the SOUND_TRIGGER_LATCH write address. [seen] */
export const IN2_PORT = 0x7d00;
/** DSW0_PORT (0x7d80) — Hardware DIP-switch bank DSW0 (read); the driver map comment mislabels it DSW1 but the MAME port tag is DSW0. Read device at the SOUND_IRQ write address. [seen] */
export const DSW0_PORT = 0x7d80;
/** SOUND_TUNE_LATCH (0x7c00) — single sound-command latch (board output, routed to the sound CPU); written once to select/silence a tune. [seen] */
export const SOUND_TUNE_LATCH = 0x7c00;
/** SOUND_TRIGGER_LATCH (0x7d00) — 8-bit addressable sound-trigger latch (0x7d00-0x7d07, one address per bit, data on bit 0); silenceSound clears all eight. [seen] */
export const SOUND_TRIGGER_LATCH = 0x7d00;
/** SOUND_IRQ (0x7d80) — audio-CPU IRQ line latch (board output). [seen] */
export const SOUND_IRQ = 0x7d80;
/** FLIPSCREEN (0x7d82) — LS259 flip-screen output latch bit; set to 1 at power-on. [seen] */
export const FLIPSCREEN = 0x7d82;
/** SPRITE_BANK (0x7d83) — LS259 sprite/gfx-bank select output latch bit. [seen] */
export const SPRITE_BANK = 0x7d83;
/** NMI_ENABLE (0x7d84) — LS259 interrupt/NMI-enable latch (board output): written 0 to acknowledge the vblank NMI (serviceVblankNmi), written 1 to re-arm at the frame tail (pe… [seen] */
export const NMI_ENABLE = 0x7d84;
/** DMA_DRQ (0x7d85) — i8257 DRQ request latch (board output): pulsed 0->1->0 in blitSpritesViaDma; the rising edge synchronously blits the 385-byte sprite shadow buffer to … [seen] */
export const DMA_DRQ = 0x7d85;
/** PALETTE_BANK_BIT0 (0x7d86) — LS259 palette/gfx-bank output latch, low bit (bit 0) of the 2-bit palette-bank select (write-only, unreadable). Cleared to 0 at power-on. Widely refer… [seen] */
export const PALETTE_BANK_BIT0 = 0x7d86;
/** PALETTE_BANK_BIT1 (0x7d87) — LS259 palette/gfx-bank output latch, high bit (bit 1) of the 2-bit palette-bank select (write-only, unreadable). Cleared to 0 at power-on. loc_07cb st… [seen] */
export const PALETTE_BANK_BIT1 = 0x7d87;
/** VRAM_ROW_STEP_UP (0xffe0) — Not an address: the signed 16-bit displacement -0x20 (-32) added to a video-RAM/tilemap pointer to step back one 32-column row, i.e. draw a column upw… [seen] */
export const VRAM_ROW_STEP_UP = 0xffe0;

// --- naming-hoist batch 1 (2-derive converged; see grounding tags) ---
/** WORK_RAM_BASE (0x6000) — Base of the 0x6000-page work RAM; low bound of the power-on RAM-clear loop in clearRamAndInitHardware. A structural page base, not a data cell. (structural constant, not a data cell). */
export const WORK_RAM_BASE = 0x6000;
/** MARIO_STATE_CLEAR_END (0x6226) — Inclusive top of the per-board zeroed Mario/player-state span 0x6200-0x6226; initBoardState loop bound, stops just below BOARD (0x6227) which persists (structural constant, not a data cell). */
export const MARIO_STATE_CLEAR_END = 0x6226;
/** BOARD_STATE_CLEAR_END (0x6b00) — Exclusive upper bound (page 0x6b00) of the per-board work-RAM clear loop in initBoardState, begun at BOARD_OBJ_SCRATCH (0x6280); structural range boun (structural constant, not a data cell). */
export const BOARD_STATE_CLEAR_END = 0x6b00;
/** ANIM_PACE_COUNTER (0x62af) — Shared per-frame scratch counter used by the active animation/cutscene step to pace/gate stepping (inc-and-mask 1-in-8/16, or reload-and-downcount gat [seen] */
export const ANIM_PACE_COUNTER = 0x62af;
/** FIXED_HAZARD_PHASE (0x62b9) — Fixed-hazard fire-release phase bitfield: bit0 runs body, bit1 selects 2nd arm whose underflow requests a new fire; armed by board setup and spawn tri [seen] */
export const FIXED_HAZARD_PHASE = 0x62b9;
/** HIT_EFFECT_LATCH (0x6350) — Hit-effect latch: set to the collision overlap on a hammer hit; while nonzero per-frame routines run one effect beat/skip; cleared at effect teardown. [seen] */
export const HIT_EFFECT_LATCH = 0x6350;
/** ANIM_STEP_COUNTER (0x6390) — Increment-driven animation step/sweep counter, SHARED (subsystem-neutral): drives the attract colour-cycle sweep (up to 0x80) and the how-high/interlu [seen] */
export const ANIM_STEP_COUNTER = 0x6390;
/** FIRE_RECORDS_100M (0x64a0) — Base of the two 100m-only fire records (records 5-6) in OBJ_ARRAY_64; seed100mBoardObjects (IX) sets +0/+0x20 OBJ_ACTIVE=1 on both. [seen] */
export const FIRE_RECORDS_100M = 0x64a0;
/** FIRE_RECORDS_100M_X (0x64a3) — OBJ_X (+3) of the first 100m extra fire record (FIRE_RECORDS_100M+3); copyBytePairsStrided seeds the X byte into records 5-6. [seen] */
export const FIRE_RECORDS_100M_X = 0x64a3;
/** FIRE_RECORDS_100M_CODE (0x64a7) — OBJ_SPRITE_CODE (+7) of the first 100m extra fire record (FIRE_RECORDS_100M+7); replicateGroupStrided seeds the appearance group into records 5-6. [seen] */
export const FIRE_RECORDS_100M_CODE = 0x64a7;
/** OBJ_ARRAY_67_PAGE68 (0x6800) — Base of barrel records 8-9 (OBJ_ARRAY_67+0x100) on page 0x68; seed25mBoardObjects lays the final 2 of the 10 barrel records here after the first 8 at [seen] */
export const OBJ_ARRAY_67_PAGE68 = 0x6800;
/** BLINK_SPRITE_CODE (0x6905) — Code byte of SPRITE_BUFFER sprite record 1 (0x6900+5); colour-cycle counter toggles it (seeded 0x13) to blink the sprite. [seen] */
export const BLINK_SPRITE_CODE = 0x6905;
/** SPRITE_OBJ_REC2_X (0x6910) — X byte of sprite-object block record 2 (SPRITE_OBJ_BLOCK 0x6908 + 0x08); dispatchKongWalkFrame routes the Kong-walk sprite by this X vs the rail regio [seen] */
export const SPRITE_OBJ_REC2_X = 0x6910;
/** MARIO_SPRITE_RECORD_CODE (0x694d) — Code byte of Mario's sprite record (MARIO_SPRITE_RECORD 0x694c +1); entry_1da6 copies MARIO_SPRITE_CODE(0x6207) here; rivet finale reuses it for the t [seen] */
export const MARIO_SPRITE_RECORD_CODE = 0x694d;
/** M100_FIRE_SPRITE_PAIR (0x6950) — SPRITE_BUFFER 2-record HW sprite mirror for 100m's extra fire records 5-6 (OBJ_ARRAY_64+0xA0, stride 0x20); seed100mBoardObjects fills, loc_30db clear [seen] */
export const M100_FIRE_SPRITE_PAIR = 0x6950;
/** OBJ_66_SPRITES (0x6958) — SPRITE_BUFFER 6-record HW sprite mirror of OBJ_ARRAY_66 (75m moving objects); seed75mBoardObjects gathers 6 records here, loc_30db clears B=6 [seen] */
export const OBJ_66_SPRITES = 0x6958;
/** FIRE_SPRITES (0x69d0) — SPRITE_BUFFER mirror of OBJ_ARRAY_64 (THE FIRES): publishFireSprites gathers its 5 records here; buildEffectSprite/entry_1ea0 read it as the page-<0x6 [seen] */
export const FIRE_SPRITES = 0x69d0;
/** M50_OBJ1_SPRITE_PAIR_BASE (0x69e4) — 50m board: base of object-1's mirrored sprite tile-code counter PAIR in SPRITE_BUFFER; loc_2602 loads HL=0x69e4 and calls loc_26a6 (steps +1/+5). Sibl [seen] */
export const M50_OBJ1_SPRITE_PAIR_BASE = 0x69e4;
/** HAMMER_OBJ1_SPRITE_RECORD (0x6a18) — 4-byte sprite-shadow record in SPRITE_BUFFER for the FIRST hammer object (OBJ_PAIR_6680's first record); seedSpriteObjectPair gathers the pair here, d [seen] */
export const HAMMER_OBJ1_SPRITE_RECORD = 0x6a18;
/** loc_6209 (0x6209) — Mario's object-record (base 0x6200) collision half-extent on X (+0x09=OBJ_HIT_EXTENT_X); initBoardState seeds 4, findCollidingObject reads it paired w [seen] (placeholder; names-debt) */
export const loc_6209 = 0x6209;
/** loc_620a (0x620a) — Mario's object-record (base 0x6200) collision half-extent on Y (+0x0a=OBJ_HIT_EXTENT_Y); initBoardState seeds 8, findCollidingObject reads it paired w [seen] (placeholder; names-debt) */
export const loc_620a = 0x620a;
/** loc_621a (0x621a) — Shared 1-byte transient flag with unrelated writers: climb machine sets near a ladder-scan end (loc_1afe) and reads to hold the climb timer (loc_1d76) [seen] (placeholder; names-debt) */
export const loc_621a = 0x621a;
/** loc_638f (0x638f) — Shared working byte in the 25m barrel-release slot-claim cluster: armBarrelRelease stashes the caller's mode byte here; advanceBarrelRelease reads it [seen] (placeholder; names-debt) */
export const loc_638f = 0x638f;
/** loc_6393 (0x6393) — Per-pass gate byte REUSED across two subsystems with divergent meaning: barrel-release 'a release is in-flight / skip this pass' bit0 (set by releaseB [seen] (placeholder; names-debt) */
export const loc_6393 = 0x6393;
/** loc_6944 (0x6944) — Dest of an 8-byte (2 sprite-record) fixed-table block copy into SPRITE_BUFFER during 50m board object setup; specific per-record role unclear. [seen] (placeholder; names-debt) */
export const loc_6944 = 0x6944;
/** loc_6970 (0x6970) — SPRITE_BUFFER 4-record (0x10-byte) sprite block loaded from fixed ROM template 0x1121 during 75m setup (seed75mBoardObjects), just past OBJ_66_SPRITES [seen] (placeholder; names-debt) */
export const loc_6970 = 0x6970;
/** loc_69fc (0x69fc) — 4-byte sprite-shadow record in SPRITE_BUFFER seeded from a fixed ROM template on both 25m (0x3e00) and 50m (0x3e04) board setup; on-screen role not es [seen] (placeholder; names-debt) */
export const loc_69fc = 0x69fc;

// --- naming-hoist batch 2 (2026-09-20): grounded cells (2-derive + ground-confirmed) ---
/** P2_SAVED_LEVEL (0x6049) — Player 2's saved LEVEL field (offset +1 of P2_CONTEXT 0x6048's 8-byte block: LIVES,LEVEL,SEQPTR_lo,SEQPTR_hi,...). ldir-restored to the live LEVEL 0x6229 at ROM [seen] */
export const P2_SAVED_LEVEL = 0x6049;
/** SND_TRIGGER_7 (0x6087) — 8th (index 7) per-latch-bit sound-trigger countdown, top element of SND_TRIGGER[8] at 0x6080-0x6087 (ls259.6h bit 7). Per-NMI sub_00e0 (ROM 0x00E0) decrements i [seen] */
export const SND_TRIGGER_7 = 0x6087;
/** BOARD_OBJ_RECORD_1 (0x6288) — Base (+0 = 4-way state selector) of the SECOND 50m board-object record; the stride-8 pair at 0x6280(rec0)/0x6288(rec1) that dispatch50mObjectState (sub_2207) pi [seen] */
export const BOARD_OBJ_RECORD_1 = 0x6288;
/** RIVET_PRESENT_7 (0x6299) — 8th (index 7) per-rivet present flag (1=still there), top element of RIVET_PRESENT[8] at 0x6292-0x6299 on the 100m rivet board. ROM 0x1A7B indexes 0x6292+b, tes [code] */
export const RIVET_PRESENT_7 = 0x6299;
/** CLIMB_FIGURE_WALK_PTR_HI (0x63a9) — High byte of the 16-bit CLIMB_FIGURE_WALK_PTR word (0x63a8): VRAM write pointer for the climbing figures on the 'HOW HIGH' bonus screen (buildHowHighScreen), se [seen] */
export const CLIMB_FIGURE_WALK_PTR_HI = 0x63a9;
/** OBJ_ARRAY_64_REC0_X (0x6403) — X (horizontal position) field of record 0 in the 0x6400 stride-0x20 hazard-object array (OBJ_ARRAY_64 + OBJ_X offset 0x03). Live horizontal sweep updated by the [seen] */
export const OBJ_ARRAY_64_REC0_X = 0x6403;
/** OBJ_ARRAY_64_REC0_Y (0x6405) — Y (vertical position) field of record 0 in the 0x6400 stride-0x20 hazard-object array (OBJ_ARRAY_64 + OBJ_Y offset 0x05). Live vertical sweep updated by the mov [seen] */
export const OBJ_ARRAY_64_REC0_Y = 0x6405;
/** FIRE0_SPRITE_CODE (0x6407) — OBJ_SPRITE_CODE field (+7) of fire slot 0 in OBJ_ARRAY_64 (THE FIRES, stride 0x20): sprite tile-code, copied to HW sprite +1 by gatherSpriteRecords [seen] */
export const FIRE0_SPRITE_CODE = 0x6407;
/** FIRE0_SPRITE_ATTR (0x6408) — OBJ_SPRITE_ATTR field (+8) of fire slot 0 in OBJ_ARRAY_64: sprite attribute/colour, copied to HW sprite +2; hammer A/B is the causal control [seen] */
export const FIRE0_SPRITE_ATTR = 0x6408;
/** FIRE0_STATE (0x640d) — OBJ_STATE field (+0x0d) of fire slot 0 in OBJ_ARRAY_64: per-object movement/collision state-machine selector; entry_333d writes {0,4,8}, full live enum {0,1,2,4 [seen] */
export const FIRE0_STATE = 0x640d;
/** FIRE1_ACTIVE (0x6420) — OBJ_ACTIVE field (+0) of fire slot 1 in OBJ_ARRAY_64 (record-1 base = 0x6400+0x20): bit0 = active/live slot; scanned by spawn/collision sweeps [seen] */
export const FIRE1_ACTIVE = 0x6420;
/** HAMMER0_IN_PLAY (0x6681) — In-play flag (OBJ_PAIR_6680 + HAMMER_IN_PLAY, +0x01) of the FIRST hammer object record; marks that Mario has grabbed hammer 0. Set by latchHammerTouch (ROM 0x29 [seen] */
export const HAMMER0_IN_PLAY = 0x6681;
/** HAMMER_OBJ2_BASE (0x6690) — Base (OBJ_ACTIVE, +0) byte of the SECOND hammer object record -- OBJ_PAIR_6680 record 1 (0x6680 + 0x10). Built by seedSpriteObjectPair (ROM 0x11A6) which sets a [seen] */
export const HAMMER_OBJ2_BASE = 0x6690;
/** HAMMER_B_IN_PLAY (0x6691) — In-play flag (+0x01) of the SECOND hammer record (OBJ_PAIR_6680's 0x6690 record); marks that Mario grabbed hammer B. Set by latchHammerTouch (ROM 0x296F), clear [seen] */
export const HAMMER_B_IN_PLAY = 0x6691;
/** BARREL_0_X (0x6703) — X coordinate (OBJ_X, +3) of barrel record 0 in OBJ_ARRAY_67 ('THE BARRELS', base 0x6700, board-1 only); horizontal position of the first rolling barrel. [seen] */
export const BARREL_0_X = 0x6703;
/** BARREL_0_Y (0x6705) — Y coordinate (OBJ_Y, +5) of barrel record 0 in OBJ_ARRAY_67 ('THE BARRELS'); vertical position of the first rolling barrel. [seen] */
export const BARREL_0_Y = 0x6705;
/** BARREL_0_SPRITE_CODE (0x6707) — Sprite tile code (OBJ_SPRITE_CODE, +7) of barrel record 0 in OBJ_ARRAY_67 ('THE BARRELS'); barrel animation-frame tile, copied by gatherSpriteRecords to sprite [seen] */
export const BARREL_0_SPRITE_CODE = 0x6707;
/** BARREL_1_ACTIVE (0x6720) — OBJ_ACTIVE (+0) active-flag byte at the base of barrel record 1 in OBJ_ARRAY_67 (THE BARRELS, stride 0x20); active enum {0,1,2}, board-1 only [seen] */
export const BARREL_1_ACTIVE = 0x6720;
/** BARREL_2_ACTIVE (0x6740) — OBJ_ACTIVE (+0) active-flag byte at the base of barrel record 2 in OBJ_ARRAY_67 (THE BARRELS, stride 0x20); active enum {0,1,2}, board-1 only [seen] */
export const BARREL_2_ACTIVE = 0x6740;
/** BARREL_3_ACTIVE (0x6760) — OBJ_ACTIVE (+0) active-flag byte at the base of barrel record 3 in OBJ_ARRAY_67 (THE BARRELS, stride 0x20); active enum, board-1 only [seen] */
export const BARREL_3_ACTIVE = 0x6760;
/** BARREL_4_ACTIVE (0x6780) — OBJ_ACTIVE (+0) active-flag byte at the base of barrel record 4 in OBJ_ARRAY_67 (THE BARRELS, stride 0x20); active enum, board-1 only [seen] */
export const BARREL_4_ACTIVE = 0x6780;
/** BLINK_SPRITE0_CODE (0x6901) — Code byte of sprite-shadow record 0 (SPRITE_BUFFER 0x6900 +1) — the first of the rivet board's decorative blink sprite pair; blinkSpritePairOn/Off set/clear bit [seen] */
export const BLINK_SPRITE0_CODE = 0x6901;
/** STACK_TOP (0x6c00) — Initial stack pointer / top of the guest stack (STACK_SCRATCH.hi); clearRamAndInitHardware sets SP=0x6c00 at boot and the stack grows downward into STACK_SCRATC [code] */
export const STACK_TOP = 0x6c00;
/** SPRITE_RAM_BASE (0x7000) — Base of the 1KB hardware sprite RAM (0x7000-0x73FF); i8257 DMA destination for the 0x6900 sprite shadow buffer every vblank; zero-cleared at boot/board setup. [seen] */
export const SPRITE_RAM_BASE = 0x7000;
/** BONUS_READOUT_FRAME_CELL (0x7486) — Middle cell of column 1 in the 6x3 bonus-readout tile frame (base BONUS_READOUT_TILE_BASE 0x7465, column stride 0x20); renderBonusDisplay stamps a fixed frame t [seen] */
export const BONUS_READOUT_FRAME_CELL = 0x7486;
/** BONUS_READOUT_LEADING_CELL (0x74a6) — A higher-order (leading) cell of the on-screen BONUS readout VRAM column, blanked (tile 0x70) by renderBonusDisplay's leading-zero-suppression path; sits in the [seen] */
export const BONUS_READOUT_LEADING_CELL = 0x74a6;
/** FIXED_DECOR_TILE_HI (0x74af) — Higher-address cell of a fixed two-tile decorative glyph stamped into the tilemap (tile 0x9f); pairs with 0x748f (tile 0x9e). Constant tilemap furniture, not a [seen] */
export const FIXED_DECOR_TILE_HI = 0x74af;
/** LEVEL_HUD_FURNITURE_A (0x74e3) — Fixed furniture tile (0x34) in the lives/level HUD column, drawn by drawLivesAndLevel below the level digits (same column as LEVEL_UNITS_CELL 0x74a3 / LEVEL_TEN [seen] */
export const LEVEL_HUD_FURNITURE_A = 0x74e3;
/** LEVEL_HUD_FURNITURE_B (0x7503) — Fixed furniture tile (0x1c) in the lives/level HUD column, drawn by drawLivesAndLevel; pairs with 0x74e3 in the FURNITURE table. Static furniture, not a variabl [seen] */
export const LEVEL_HUD_FURNITURE_B = 0x7503;
/** PLAYFIELD_SIDE_COL_BASE (0x7522) — Top cell of the 14-cell left tilemap side-column strip blanked during playfield clear (steps +0x20 for 0x0e cells); pairs with 0x7523. Cleared to BLANK_TILE 0x1 [seen] */
export const PLAYFIELD_SIDE_COL_BASE = 0x7522;
/** COLOR_COLUMN_B_TOP (0x7583) — Top cell of decorative colour-cycle column B (VRAM tilemap 0x7400+; row 12, stride 0x20), painted as the continuation of column A (COLOR_COLUMN_A_TOP 0x7623) in [seen] */
export const COLOR_COLUMN_B_TOP = 0x7583;
/** COINAGE_1P_DIGIT_CELL (0x756c) — VRAM tilemap cell displaying the coins-needed-for-1P digit on the attract/title score screen; composeAttractTitleScreen writes it via writeDigitPairWithCarry fr [seen] */
export const COINAGE_1P_DIGIT_CELL = 0x756c;
/** RIVET_BAND_ROW_BASE_B (0x7547) — Fixed VRAM tilemap row base (row 10, col 7) stamped with the two-tile band motif during 100m-rivet (board 4) setup; second of the two row bases fed to stampTwoT [seen] */
export const RIVET_BAND_ROW_BASE_B = 0x7547;
/** PLAYFIELD_SIDE_BLANK_COL_B (0x7523) — Base cell (row 9, col 3, adjacent to SCORE_VRAM_COLUMN_P2 0x7521) of the second of two 14-cell vertical side-column runs that clearPlayfieldAndSprites blanks (t [seen] */
export const PLAYFIELD_SIDE_BLANK_COL_B = 0x7523;
/** COINAGE_DIGIT_TENS_CARRY_CELL (0x758e) — Fixed VRAM tile that receives the tens digit '1' when the attract/title coinage digit-pair's right value carries to 10 (writeDigitPairWithCarry's value==0x0a ar [seen] */
export const COINAGE_DIGIT_TENS_CARRY_CELL = 0x758e;
/** INTRO_CLIMB_SCROLL_COL_B_BASE (0x75c0) — Base VRAM/tilemap cell of the second column scrolled up one row per step by scrollClimbGraphicStep in the opening Kong-climb intro cutscene (copyByteDisplaced b [seen] */
export const INTRO_CLIMB_SCROLL_COL_B_BASE = 0x75c0;
/** BLINK_COLOR_COLUMN_MID (0x75e4) — Middle cell of the shared 3-cell descending colour-cycle VRAM column (top BLINK_COLOR_COLUMN_TOP=0x75c4, stride 0x20 -> 0x75c4/0x75e4/0x7604) filled by the blin [seen] */
export const BLINK_COLOR_COLUMN_MID = 0x75e4;
/** INTRO_CLIMB_SCROLL_COL_A_BASE (0x7600) — Base VRAM/tilemap cell of the first column scrolled up one row per step by scrollClimbGraphicStep in the opening Kong-climb intro cutscene (copyByteDisplaced ba [seen] */
export const INTRO_CLIMB_SCROLL_COL_A_BASE = 0x7600;
/** BLINK_COLOR_COLUMN_BOTTOM (0x7604) — Bottom cell of the shared 3-cell descending colour-cycle VRAM column (0x75c4/0x75e4/0x7604, stride 0x20); painted by the colour-cycle blink driver's leave-as-is [seen] */
export const BLINK_COLOR_COLUMN_BOTTOM = 0x7604;
/** HIGH_SCORE_DISPLAY_CELL (0x7641) — Fixed VRAM column-anchor cell where drawHighScore renders the 6-digit packed-BCD high score (six digits climbing the column). [seen] */
export const HIGH_SCORE_DISPLAY_CELL = 0x7641;
/** RIVET_BOARD_BAND_BASE (0x7687) — Fixed tilemap row base (one of two, other=0x7547) for the 100m rivet-board (board 4) two-band decorative tile motif: 4 cells of tile 0xFD, a 28-cell gap, then 4 [seen] */
export const RIVET_BOARD_BAND_BASE = 0x7687;
/** TITLE_FIXED_DIGIT_PAIR_LEFT_CELL (0x768c) — VRAM tilemap cell holding the left/ones digit tile of the attract title screen's fixed "1 2" two-cell field (partner "2" tile at 0x768e); written by writeDigitP [seen] */
export const TITLE_FIXED_DIGIT_PAIR_LEFT_CELL = 0x768c;
/** HOW_HIGH_TILE_BLOCK_TOPLEFT_3 (0x76d0) — Top-left VRAM cell of the 3rd of four 5x14 (70-tile) blank-tile blocks loc_17b6 stamps with tile 0x10 (fillTileBlock) then overdraws with girder/ladder segment [seen] */
export const HOW_HIGH_TILE_BLOCK_TOPLEFT_3 = 0x76d0;
/** HOW_HIGH_TILE_BLOCK_TOPLEFT_2 (0x76d5) — Top-left VRAM cell of the 2nd of four 5x14 (70-tile) blank-tile blocks loc_17b6 stamps with tile 0x10 (fillTileBlock) then overdraws with girder/ladder segment [seen] */
export const HOW_HIGH_TILE_BLOCK_TOPLEFT_2 = 0x76d5;
/** HOWHIGH_GIRDER_BLOCK0_VRAM (0x76da) — Top-left VRAM tilemap cell of the first of four 5x14 blank-tile (0x10) blocks the how-high/25m-intro board render clears before drawing girder/ladder segments o [seen] */
export const HOWHIGH_GIRDER_BLOCK0_VRAM = 0x76da;
/** M50_TILE_MOTIF_LEFT_VRAM (0x776c) — VRAM tilemap cell stamped with tile 0x10 as the left half of the 50m conveyor board's fixed two-cell motif; only written on board 2 (50m), gated off otherwise. [seen] */
export const M50_TILE_MOTIF_LEFT_VRAM = 0x776c;
/** TILEMAP_VRAM_LAST (0x77ff) — Final byte (offset 0x3FF) of the 0x7400-0x77FF tilemap/video RAM; boot RAM-clear fill (loc_0266, 0x0281-0x028f) sets it to blank tile 0x10 and the display-list [seen] */
export const TILEMAP_VRAM_LAST = 0x77ff;
/** SOUND_TRIGGER_LATCH_7 (0x7d07) — Bit-7 (8th) address of the ls259.6h sound-trigger latch (0x7d00-0x7d07, one bit per address); driven from shadow countdown counter 0x6087 by the sound-driver ti [seen] */
export const SOUND_TRIGGER_LATCH_7 = 0x7d07;
/** HOW_HIGH_TILE_BLOCK_4_ANCHOR (0x76cb) — Role is correct and code-readable: 0x76cb is the fillTileBlock destination anchor of the 4th of four 5x14 (70-tile) blank-tile blocks in loc [seen] */
export const HOW_HIGH_TILE_BLOCK_4_ANCHOR = 0x76cb;
/** loc_6439 (0x6439) — loc_31dd (frozen oracle, ROM 0x31DD) confidently writes constant 0x02 to 0x6439 (+0x6479) gated on 0x6380>=3 signed AND sub_31f6()==1 — code (placeholder; names-debt) */
export const loc_6439 = 0x6439;
/** loc_6479 (0x6479) — Only writer is armAlternateFireModeAtHighDifficulty (0x31dd): mem8[OBJ_ARRAY_64+0x79]=2, i.e. field +0x19 of OBJ_ARRAY_64 record 3 (base 0x6 (placeholder; names-debt) */
export const loc_6479 = 0x6479;
/** loc_6840 (0x6840) — Geometry checks out: OBJ_ARRAY_67=0x6700, stride 0x20 x10 records occupy 0x6700..0x683F, so 0x6840 is the first byte past the barrel array. (placeholder; names-debt) */
export const loc_6840 = 0x6840;
/** loc_6be0 (0x6be0) — Role CONFIRMED and grounded. 0x6be0 = STACK_SCRATCH.lo (names.js:1756); manifest.js:171 documents SP inits at 0x6C00 and the region [0x6BE0, (placeholder; names-debt) */
export const loc_6be0 = 0x6be0;
/** loc_748a (0x748a) — 0x748a lies inside dkong's fixed video-RAM region (boards/dkong/hardware.json: "video" base 0x7400 size 0x400 -> 0x7400-0x77FF; offset 0x8a= (placeholder; names-debt) */
export const loc_748a = 0x748a;
/** loc_748c (0x748c) — Confidently readable as a VRAM tilemap byte (0x7400-0x77FF range, boards/dkong/memory.js + hardware.json) written the constant BLANK_TILE 0x (placeholder; names-debt) */
export const loc_748c = 0x748c;
/** loc_748e (0x748e) — 0x748e is a video-RAM tilemap cell (0x7400-0x7800 = VIDEO_RAM per clearRamAndInitHardware.js). Sole idiomatic writer stamp50mBoardTiles.js s (placeholder; names-debt) */
export const loc_748e = 0x748e;
/** loc_748f (0x748f) — 0x748f is confirmed tilemap VRAM (boards/dkong/hardware.json + memory.js: video RAM 0x7400-0x77FF). Sole writer is idiomatic/stampFixedTileP (placeholder; names-debt) */
export const loc_748f = 0x748f;
/** loc_74aa (0x74aa) — CONFIRMS proposal. 0x74aa is offset 0xAA within dkong tilemap VRAM 0x7400-0x77FF (hardware.json: 1024B/32x32) — fixed hardware role = a char (placeholder; names-debt) */
export const loc_74aa = 0x74aa;
/** loc_760d (0x760d) — 0x760d is a shared tilemap VRAM cell (video RAM 0x7400-0x77FF per boards/dkong/hardware.json:26; offset 0x20d = row16/col13, and 0x770d = ro (placeholder; names-debt) */
export const loc_760d = 0x760d;
/** loc_770d (0x770d) — Role core is faithful and code-readable: idiomatic stamp75mBoardTiles->fillTileRowPair matches oracle loc_0d27/loc_0d30 (17x tile 0xFD then (placeholder; names-debt) */
export const loc_770d = 0x770d;
/** loc_776e (0x776e) — 0x776e is in the DK VRAM tilemap range 0x7400-0x77FF (boards/dkong/memory.js:53-54). Only games/dkong/idiomatic/stamp50mBoardTiles.js touche (placeholder; names-debt) */
export const loc_776e = 0x776e;


// --- ROM local-const hoist batch (2026-09-19) ---
/** RESUME_AFTER_STATE_WALK (0x30f6) — return PC after the effect-state-walk dispatch (updateFires coroutine resume). */
export const RESUME_AFTER_STATE_WALK = 0x30f6;
/** RESUME_AFTER_OBJECT_DISPATCH (0x1986) — return PC after the object dispatch in runGameplayFrame. */
export const RESUME_AFTER_OBJECT_DISPATCH = 0x1986;
/** BAND_TABLE (0x38dc) — ROM table of per-band values read by loc_0b68. [seen] */
export const BAND_TABLE = 0x38dc;
/** ATTRACT_SCRIPT_TABLE (0x21d1) — ROM attract-demo input script table. [seen] */
export const ATTRACT_SCRIPT_TABLE = 0x21d1;
/** ANIM_STRING_START (0x39cc) — ROM base of the animation string emitted by loc_2d83. [seen] */
export const ANIM_STRING_START = 0x39cc;
/** ANIM_STRING_RESTART (0x39c3) — ROM anim-string restart pointer. [seen] */
export const ANIM_STRING_RESTART = 0x39c3;
/** SCORE_ADDEND_TABLE (0x3529) — ROM table of per-event score addends read by addToScoreTask. [seen] */
export const SCORE_ADDEND_TABLE = 0x3529;

// Board-setup ROM templates: fixed source data the seed<board>BoardObjects routines block-copy or
// strided-replicate into RAM object/sprite records. Named after their copy destination; _TEMPLATE
// = appearance group broadcast into the sprite-code (+7) field, _POSITION_TABLE = X/Y pairs. [code].
/** BONUS_COUNTDOWN_SPRITES_TEMPLATE (0x3ddc) — 25m source block-copied into BONUS_COUNTDOWN_SPRITES. [seen] */
export const BONUS_COUNTDOWN_SPRITES_TEMPLATE = 0x3ddc;
/** OBJ_ARRAY_64_TEMPLATE (0x3dec) — shared 25m/50m/75m appearance template broadcast into OBJ_ARRAY_64. [seen] */
export const OBJ_ARRAY_64_TEMPLATE = 0x3dec;
/** OBJ_ARRAY_64_TEMPLATE_100M (0x3df0) — 100m appearance template broadcast into OBJ_ARRAY_64. [seen] */
export const OBJ_ARRAY_64_TEMPLATE_100M = 0x3df0;
/** OBJ_RECORD_66A0_TEMPLATE_25M (0x3df4) — 25m source record scattered into OBJ_RECORD_66A0. [seen] */
export const OBJ_RECORD_66A0_TEMPLATE_25M = 0x3df4;
/** OBJ_RECORD_66A0_TEMPLATE_50M (0x3dfa) — 50m source record scattered into OBJ_RECORD_66A0. [seen] */
export const OBJ_RECORD_66A0_TEMPLATE_50M = 0x3dfa;
/** SPRITE_69FC_TEMPLATE_25M (0x3e00) — 25m template block-copied into loc_69fc. [seen] */
export const SPRITE_69FC_TEMPLATE_25M = 0x3e00;
/** SPRITE_69FC_TEMPLATE_50M (0x3e04) — 50m template block-copied into loc_69fc. [seen] */
export const SPRITE_69FC_TEMPLATE_50M = 0x3e04;
/** OBJ_APPEARANCE_TEMPLATE_ROM (0x3e08) — ROM 0x0c-byte shared sprite code/attribute appearance template stamped into both object records by seedSpriteObjectPair. [seen] */
export const OBJ_APPEARANCE_TEMPLATE_ROM = 0x3e08;
/** OBJ_PAIR_6680_POSITION_TABLE_25M (0x3e0c) — 25m X/Y table scattered into OBJ_PAIR_6680. [seen] */
export const OBJ_PAIR_6680_POSITION_TABLE_25M = 0x3e0c;
/** OBJ_PAIR_6680_POSITION_TABLE_50M (0x3e10) — 50m X/Y table scattered into OBJ_PAIR_6680. [seen] */
export const OBJ_PAIR_6680_POSITION_TABLE_50M = 0x3e10;
/** OBJ_PAIR_6680_POSITION_TABLE_100M (0x3e14) — 100m X/Y table scattered into OBJ_PAIR_6680. [seen] */
export const OBJ_PAIR_6680_POSITION_TABLE_100M = 0x3e14;
/** OBJ_ARRAY_65A0_TEMPLATE (0x3e18) — 50m appearance template broadcast into OBJ_ARRAY_65A0. [seen] */
export const OBJ_ARRAY_65A0_TEMPLATE = 0x3e18;
/** SPRITE_6944_TEMPLATE_50M (0x3e1c) — 50m template block-copied into loc_6944. [seen] */
export const SPRITE_6944_TEMPLATE_50M = 0x3e1c;
/** M50_OBJ1_SPRITE_PAIR_TEMPLATE (0x3e24) — 50m template block-copied into M50_OBJ1_SPRITE_PAIR_BASE. [seen] */
export const M50_OBJ1_SPRITE_PAIR_TEMPLATE = 0x3e24;
/** COLLISION_SPRITES_TEMPLATE_50M (0x3e3c) — 50m template block-copied into OBJECT_COLLISION_SPRITES. [seen] */
export const COLLISION_SPRITES_TEMPLATE_50M = 0x3e3c;
/** COLLISION_SPRITES_TEMPLATE_75M (0x3e48) — 75m template block-copied into OBJECT_COLLISION_SPRITES. [seen] */
export const COLLISION_SPRITES_TEMPLATE_75M = 0x3e48;
/** COLLISION_SPRITES_TEMPLATE_100M (0x3e54) — 100m template block-copied into OBJECT_COLLISION_SPRITES. [seen] */
export const COLLISION_SPRITES_TEMPLATE_100M = 0x3e54;
/** OBJ_ARRAY_66_TEMPLATE (0x3e60) — 75m appearance template broadcast into OBJ_ARRAY_66. [seen] */
export const OBJ_ARRAY_66_TEMPLATE = 0x3e60;
/** OBJ_ARRAY_66_POSITION_TABLE (0x3e64) — 75m X/Y table scattered into OBJ_ARRAY_66. [seen] */
export const OBJ_ARRAY_66_POSITION_TABLE = 0x3e64;
/** OBJ_ARRAY_67_TEMPLATE (0x101b) — 25m appearance template broadcast into OBJ_ARRAY_67 (and its page-68 tail). [seen] */
export const OBJ_ARRAY_67_TEMPLATE = 0x101b;
/** SPRITE_6970_TEMPLATE_75M (0x1121) — 75m template block-copied into loc_6970. [seen] */
export const SPRITE_6970_TEMPLATE_75M = 0x1121;
/** OBJ_ARRAY_64_TEMPLATE_100M_EXTRA (0x117e) — 100m appearance template for the extra fire records in OBJ_ARRAY_64. [seen] */
export const OBJ_ARRAY_64_TEMPLATE_100M_EXTRA = 0x117e;
/** OBJ_ARRAY_64_POSITION_TABLE_100M_EXTRA (0x1182) — 100m X/Y table for the extra fire records in OBJ_ARRAY_64. [seen] */
export const OBJ_ARRAY_64_POSITION_TABLE_100M_EXTRA = 0x1182;
/** OBJ_ARRAY_65_TEMPLATE (0x11a2) — 50m/75m appearance template broadcast into OBJ_ARRAY_65. [seen] */
export const OBJ_ARRAY_65_TEMPLATE = 0x11a2;

export const ROUTINES = {
  0x062a: { name: "loc_062a", role: "one step of the on-screen bonus readout, run as a scheduled task", cert: "seen" },
  0x1c05: { name: "loc_1c05", role: "resolve one airborne frame: descent probe then one of four tails", cert: "seen" },
  0x1fac: { name: "loc_1fac", role: "carry an OBJ_ARRAY_67 girder record one step along its travel", cert: "seen" },
  0x2053: { name: "loc_2053", role: "arc-travel branch of the OBJ_ARRAY_67 object sweep", cert: "seen" },
  0x2101: { name: "loc_2101", role: "offer an object to bottom-of-screen then left-edge retirement checks", cert: "seen" },
  0x2118: { name: "loc_2118", role: "split one object record on vertical position (OBJ_Y)", cert: "seen" },
  0x2146: { name: "loc_2146", role: "object re-launch arm taken while Y is still above the 0xE0 line", cert: "seen" },
  0x2153: { name: "loc_2153", role: "clear an object record fractional X/Y remainders and airborne counter", cert: "seen" },
  0x215f: { name: "loc_215f", role: "stage the grader inputs for one object, run the grader, fall into the sprite tail", cert: "seen" },
  0x2b1c: { name: "loc_2b1c", role: "probe Mario descent landing; on a normal result run the board-gated follow-up", cert: "seen" },
  0x0000: { name: "boot", role: "reset/cold-boot entry — runs boot init (0x0000-0x02BC: mask vblank, then clearRamAndInitHardware), then delegates to the mainLoop generator (the coroutine go-live spine)", cert: "seen" },
  0x0008: { name: "gameActiveGuard", role: "caller-skip guard: proceed only while a credited game is in play", cert: "seen" },
  0x0010: { name: "marioActiveGuard", role: "caller-skip guard: proceed only while Mario is alive", cert: "seen" },
  0x0018: { name: "tickSubstateTimer", role: "tick the sub-state countdown, report expiry", cert: "seen" },
  0x0020: { name: "tickSubstatePrescaler", role: "tick the low half of the sub-state timer; on its underflow chain into the high half", cert: "seen" },
  0x0030: { name: "boardBitGate", role: "the `rst 0x30` vector: a per-board skip gate", cert: "seen" },
  0x0038: { name: "addToSpriteObjectColumn", role: "the `rst 0x38` vector: add the delta C into one field across all ten sprite-object records", cert: "seen" },
  0x003d: { name: "addStrided", role: "add the 8-bit constant C to each of B bytes at HL, stride DE", cert: "seen" },
  0x004e: { name: "loadSpriteObjectBlock", role: "copy the 40-byte sprite-object block from the caller's source pointer into 0x6908", cert: "seen" },
  0x0057: { name: "stirRandomSeed", role: "mix the pseudo-random seed once per vblank", cert: "seen" },
  0x0066: { name: "serviceVblankNmi", role: "the vblank NMI handler: one frame of interrupt service", cert: "seen" },
  0x0087: { name: "readControls", role: "select the active joystick port and edge-debounce it into the cooked control word the movement code reads", cert: "seen" },
  0x00b5: { name: "perFrame", role: "the per-frame service + game-state dispatch tail of the vblank NMI", cert: "seen" },
  0x00e0: { name: "soundDriverTick", role: "push the queued sound state to the audio hardware, once per vblank NMI", cert: "seen" },
  0x011c: { name: "silenceSound", role: "zero every sound output and its work-RAM shadow", cert: "seen" },
  0x0141: { name: "blitSpritesViaDma", role: "program the i8257 and blit the sprite shadow buffer to sprite RAM", cert: "seen" },
  0x017b: { name: "serviceCoinInput", role: "debounce the coin line, tally pulses, and award BCD credits", cert: "seen" },
  0x01c3: { name: "powerOnInit", role: "game state 0: the one-time power-on initialization", cert: "seen" },
  0x0207: { name: "decodeDipSwitches", role: "unpack DSW0 into the settings block, then load the ROM option table", cert: "seen" },
  0x0266: { name: "clearRamAndInitHardware", role: "power-on setup: wipe all RAM, seed the task queue, set the display hardware bits, silence the sound, and hand the game its stack", cert: "seen" },
  0x02bd: { name: "mainLoop", role: "the task-scheduler main loop — walk the page-0x60 task table (pointer at 0x60B1), dispatch each task, run the per-frame work, and advance the frame counter (the coroutine go-live spine)", cert: "seen" },
  0x0315: { name: "redrawPlayerUpIndicator", role: "blink the on-screen 'player up' indicator column, every 16th frame", cert: "seen" },
  0x0347: { name: "selectPlayerIndicatorColumnBase", entry: "selectPlayerIndicatorColumnBaseFromRegisters", role: "pick one of two video-RAM column-base addresses from a player selector", cert: "seen" },
  0x0350: { name: "awardBonusLifeAtThreshold", role: "grant the once-per-player bonus life the first time the running score reaches the operator-set threshold, then refresh the HUD", cert: "seen" },
  0x037f: { name: "rampDifficulty", role: "raise the difficulty value with level and time on the board", cert: "seen" },
  0x03a2: { name: "animateFixedHazardAndReleaseFire", role: "animate the board's fixed hazard object (a per-board CONSTANT position, boards 1 and 2 only) and, when the armed arm's countdown underflows, request the release of a new fire into OBJ_ARRAY_64", cert: "seen" },
  0x03f2: { name: "loc_03f2", role: "store a byte at a caller-given address, then bump-and-restore it on a spin coin-flip", cert: "seen" },
  0x03fb: { name: "slide50mSpriteRowAndServiceColorCycle", role: "the per-frame colour-cycle driver entry, with a 50m-only preamble that slides the whole sprite-object row's X by the published step and publishes the resulting row shift", cert: "seen" },
  0x0413: { name: "serviceColorCycle", role: "the per-frame entry to the state-0 colour cycle: advance a running sweep, or re-arm a fresh one at the frame-counter wrap, else just repaint", cert: "seen" },
  0x0426: { name: "advanceColorCycleSweep", role: "advance the colour-cycle sweep counter one step per frame and dispatch this frame's colour work", cert: "seen" },
  0x0450: { name: "dispatchColorCascadeByBoard", role: "the per-frame colour-cascade dispatcher: route by the current board into one of the colour-cycle arms", cert: "seen" },
  0x0464: { name: "resetColorCycleSweep", role: "reset (end) the colour-cycle sweep when its counter tops out, then continue the frame's colour work", cert: "seen" },
  0x0478: { name: "shiftEvenBoardSpriteColumn", role: "shift the sprite-object block's X column by a board-specific delta, then run the per-frame colour-cycle repaint", cert: "seen" },
  0x0486: { name: "dispatchColorCyclePaint", role: "the per-frame colour-cycle repaint router: read the sweep counter, then route the colour-column repaint by board and sweep phase", cert: "seen" },
  0x04a1: { name: "paintColorColumnWithLowCode", role: "the colour-cycle blink driver's LOW-CODE arm: preset the fill code to 0x10, then paint the 3-cell colour column and hold the sprite blink", cert: "seen" },
  0x04a3: { name: "paintColorColumnAndHoldBlink", role: "the colour-cycle blink driver's 'leave-as-is' arm: repaint sprite record #1's colour-RAM column, then commit its sprite code unchanged", cert: "seen" },
  0x04ac: { name: "storeBlinkSpriteCode", role: "commit sprite record #1's tile-code byte, the shared tail of the attract/how-high blink driver", cert: "seen" },
  0x04be: { name: "runRivetColorCycleBlink", role: "the 100m rivet-board branch of the per-frame colour-cycle blink driver: repaint two decorative colour columns, then blink a pair of sprites by the sweep phase and Mario's", cert: "seen" },
  0x04e1: { name: "blinkSpritePairOn", role: "the colour-cycle blink driver's 'blink ON' arm: raise the blink bit (bit 7) on BOTH decorative blink sprites, then commit via the shared store tail", cert: "seen" },
  0x04f1: { name: "paintColorColumnAndBlinkOff", role: "the rivet-board colour-cycle arm: preset the fill code to 0xEF, paint the 3-cell descending colour column at 0x7583, then blink the decorative sprite pair OFF", cert: "seen" },
  0x04f9: { name: "blinkSpritePairOff", role: "the 'blink OFF' arm of the colour-cycle blink driver: force the blink bit off on the pair of decorative sprites", cert: "seen" },
  0x0509: { name: "blinkSpritePairByX", role: "pick the decorative-sprite-pair blink phase by the player's X; the bit-6-clear arm of the rivet-board colour-cycle blink block", cert: "seen" },
  0x0514: { name: "fillDescendingColumn", role: "write a 3-cell descending run into memory at a caller stride", cert: "seen" },
  0x051c: { name: "addToScoreTask", role: "the 'add to a score' task: bump the player-up's score by a table amount, redraw it, and promote it to the high score if it now leads", cert: "seen" },
  0x055f: { name: "selectCurrentPlayerScoreCounter", role: "select the score-counter address for the player currently up", cert: "seen" },
  0x056b: { name: "loc_056b", role: "pick one of two destination columns from a zero/nonzero selector, then render a 3-byte packed-BCD counter up that column", cert: "seen" },
  0x0578: { name: "renderBcdColumnFixedCell", role: "draw a packed 3-byte BCD counter as six digits up a fixed video column", cert: "seen" },
  0x057c: { name: "renderBcdColumn", role: "draw a packed 3-byte BCD value as six digits up a video column", cert: "seen" },
  0x0583: { name: "expandBcdDigits", role: "unpack a run of packed BCD/hex bytes into two digit cells each", cert: "seen" },
  0x0593: { name: "storeDigitAndAdvance", role: "write one BCD/hex digit to the destination cell, then step the cursor", cert: "seen" },
  0x059b: { name: "resetScoreCounter", role: "zero one of the three score counters, then repaint it via the score-draw task", cert: "seen" },
  0x05c6: { name: "drawScoreTask", role: "the score-counter draw task: repaint one of the three on-screen score readouts, chosen by the task payload", cert: "seen" },
  0x05da: { name: "drawHighScore", role: "repaint the on-screen high-score readout from the HIGH_SCORE counter", cert: "seen" },
  0x05e9: { name: "drawStringVertical", role: "draw a doubly-indirected string down a tilemap column", cert: "seen" },
  0x0611: { name: "drawCreditLineInAttract", role: "repaint the 'CREDIT nn' line, but only while no credited game is in progress (attract)", cert: "seen" },
  0x0616: { name: "drawCreditDisplay", role: "paint the 'CREDIT nn' line: the label plus the credit count", cert: "seen" },
  0x066a: { name: "renderBonusDisplay", role: "render a packed two-digit BCD byte into its on-screen field, suppressing a leading zero", cert: "seen" },
  0x0689: { name: "stampTwoDigitField", role: "stamp a two-digit number's tile pair into its on-screen field: the high-digit tile into one cell, the low-digit tile into the cell one column over", cert: "seen" },
  0x0691: { name: "awardRemainingBonusToScore", role: "award the on-screen bonus (BONUS_DISPLAY) to the score as two table-selected payloads. Grounded: reached from loc_062a's task-10 dispatch on its A==0 arm -- RUN-ADV showed A=0x00 x5 / A=0x01 x20 and exactly 5 dispatches here; attract 62/62 were A=0x01, so it never fires there. CAVEAT: those 5 dispatches needed a GAME_SUBSTATE:=0x16 poke to reach the board-advance state -- in UNPOKED play it was observed 0 times over 49,700 frames, so the payout path is grounded but only via a poked board advance", cert: "seen" },
  0x06a8: { name: "stepBonusDisplayDown", role: "decrement the packed two-digit BCD counter by one, latch a 'reached zero' marker when it rolls from 01 to 00, store it back, and render it", cert: "seen" },
  0x06b8: { name: "drawLivesAndLevel", role: "redraw the reserve-lives indicator and the level-number digits", cert: "seen" },
  0x06fe: { name: "dispatchInGameSubstate", role: "vector the credited game to its current sub-state handler", cert: "seen" },
  0x073c: { name: "runAttractState", role: "service the attract game-state (GAME_STATE == 1) once per NMI", cert: "seen" },
  0x0763: { name: "restartAttractDemoAt25m", role: "on the timed sub-state advance, reset the live player context to a fresh 25m / level-1 / single-life start and (re)build the board -- the ATTRACT demo's own round, unreachable for a credited game (DIP_LIVES is 3..6 at every DSW setting)", cert: "seen" },
  0x0779: { name: "composeAttractTitleScreen", role: "build the attract title/score screen (GAME_STATE 1, sub-state 0) and hand off to the next attract step", cert: "seen" },
  0x07ad: { name: "writeDigitPairWithCarry", role: "stamp two digit tiles side by side, carrying a value of 10 into a fixed tens cell", cert: "seen" },
  0x07c3: { name: "clearScreenAndAdvanceSubstate", role: "wipe the screen, then step to the next sub-state of the current game state", cert: "seen" },
  0x07cb: { name: "loc_07cb", role: "a timed animation sub-state step: run a per-frame screen animation while a countdown timer ticks, then advance the game sub-state", cert: "seen" },
  0x084b: { name: "clearSubstateWhenTimerExpires", role: "park on a timed sub-state, then clear the sub-state index once the two-level countdown expires", cert: "seen" },
  0x0852: { name: "clearTilemapAndSprites", role: "blank the ENTIRE tilemap and zero the sprite shadow buffer, a blunt full-screen wipe for a mode/phase transition", cert: "seen" },
  0x0874: { name: "clearPlayfieldAndSprites", role: "blank the tilemap playfield and zero the sprite shadow buffer for board / power-on setup", cert: "seen" },
  0x08b2: { name: "dispatchCreditedSubstate", role: "vector the credited game (game-state 2) to its sub-state handler", cert: "seen" },
  0x08ba: { name: "enterCreditScreen", role: "accept the inserted credit and set up the credit / start-select screen, then advance to the wait-for-start sub-state", cert: "seen" },
  0x08d5: { name: "readStartButtonSelector", role: "read which allowed start button is pressed on the credit screen, and once every 8 frames redraw the start prompt", cert: "seen" },
  0x08f8: { name: "commitGameStart", role: "commit a credited game start: spend the credit(s), seed the player context records, wipe the screen, and advance into gameplay", cert: "seen" },
  0x0965: { name: "enqueueTaskBatch", role: "post a fixed, hard-coded batch of messages onto the task ring", cert: "seen" },
  0x0977: { name: "spendCredit", role: "deduct one credit and post the credit-display refresh task", cert: "seen" },
  0x0986: { name: "configureFlipScreenAndSelectSubstate", role: "the first in-game NMI's start-up step: wipe the display and sound, set the flip-screen latch for the cabinet, and pick the sub-state the game runs next", cert: "seen" },
  0x09ab: { name: "restorePlayer1Context", role: "restore player 1's saved context, re-derive the board, and arm the next sub-state", cert: "seen" },
  0x09d6: { name: "armTwoPlayerBoardSetup", role: "the 2-player arm of the board-setup sub-state step: clear two board control latches, post two draw tasks, advance the game sub-state, then paint the shared 3-cell column", cert: "seen" },
  0x09ee: { name: "draw2UpLabel", role: "stamp the three fixed video-RAM cells of player 2's '2UP' score marker", cert: "seen" },
  0x09fe: { name: "restorePlayer2Context", role: "reinstate Player 2's saved game context and arm the start-of-turn wait", cert: "seen" },
  0x0a1b: { name: "loc_0a1b", role: "one step of the two-player board-setup chain", cert: "seen" },
  0x0a37: { name: "composeScreenAndAdvanceSubstate", role: "post this intro step's draw tasks and the '1UP' score marker, then step to the next in-game sub-state", cert: "seen" },
  0x0a53: { name: "draw1UpLabel", role: "stamp the three fixed video-RAM cells of player 1's '1UP' score marker", cert: "seen" },
  0x0a63: { name: "clearScreenAndSelectIntro", role: "clear the screen and route the board-start sequence into the opening intro cutscene, or skip past it", cert: "seen" },
  0x0a76: { name: "dispatchIntroCutsceneStep", role: "vector the opening Kong-climb cutscene to its current step handler", cert: "seen" },
  0x0a8a: { name: "setupIntroCutsceneStep", role: "step 0 of the opening Kong-climb cutscene: draw the cutscene playfield and seed its animation state", cert: "seen" },
  0x0abf: { name: "runIntroClimbStep", role: "stage one climb phase of the opening Kong-climb cutscene", cert: "seen" },
  0x0ae8: { name: "animateIntroClimbStep", role: "step 2 of the opening Kong-climb cutscene: animate the climb each frame and, once the climber reaches the top, hand the cutscene to its next phase", cert: "seen" },
  0x0b06: { name: "loc_0b06", role: "one step of the opening Kong-climb cutscene's display-list build", cert: "seen" },
  0x0b68: { name: "loc_0b68", role: "step 6 of the opening Kong-climb cutscene: on EVEN frames only (`ld a,(FRAME) / rrca / ret c`), scroll the sprite-object block diagonally -- every record's Y by the next signed delta from the ROM walk table, every record's X by -1 -- and, each time that table hits its 0x7F wrap marker, rewind the cursor, cue a sound and stamp the next board band; when the last band is placed, arm the 0xB0-frame hold and advance INTRO_STEP 6 -> 7", cert: "seen" },
  0x0bb3: { name: "runIntroRoarStep", role: "the roar/finish step of the opening Kong-climb cutscene", cert: "seen" },
  0x0bda: { name: "buildHowHighScreen", role: "build the 'HOW HIGH CAN YOU GET?' interlude screen, then step the in-game sub-state forward", cert: "seen" },
  0x0c91: { name: "buildBoardWhenTimerExpires", role: "gated board (re)build: tick the sub-state countdown and build the board only on the frame the countdown expires", cert: "seen" },
  0x0c92: { name: "buildBoard", role: "build a board: wipe the playfield, arm the palette bank and the opening task, then dispatch to the per-board setup arm selected by BOARD", cert: "seen" },
  0x0cc6: { name: "loc_0cc6", role: "the shared tail every board-setup dispatch arm converges on", cert: "seen" },
  0x0cd4: { name: "setup25mGirderBoard", role: "the 25m (board 1) board-setup arm: select the 25m girder layout table, queue the 25m background tune, then hand off to the shared board-setup tail", cert: "seen" },
  0x0cdf: { name: "setup50mConveyorBoard", role: "the 50m (board 2, conveyors) board-setup arm", cert: "seen" },
  0x0cf2: { name: "setUp75mBoard", role: "the 75m (board 3, elevators) board-setup arm", cert: "seen" },
  0x0d00: { name: "stampRivetBoardTiles", role: "stamp a fixed 2-tile motif into eight video-RAM cells during 100m-rivet (board 4) setup", cert: "seen" },
  0x0d27: { name: "stamp75mBoardTiles", role: "during 75m (board 3, elevators) setup, stamp two fixed two-row tile motifs into the background tilemap", cert: "seen" },
  0x0d30: { name: "fillTileRowPair", role: "stamp a fixed two-row tile motif into the tilemap from HL: 17 cells of 0xFD along one row, then 17 cells of 0xFC on the row directly below", cert: "seen" },
  0x0d43: { name: "stampRivetBoardBands", role: "stamp the two-band tile motif into two fixed tilemap rows during 100m-rivet (board 4) setup", cert: "seen" },
  0x0d4c: { name: "stampTwoTileBands", role: "stamp two 4-cell tile bands (0xFD then 0xFC) into a video-RAM row, given the row-base pointer", cert: "seen" },
  0x0d5f: { name: "loc_0d5f", role: "board-setup continuation: run the common per-board init, scatter the object records, arm the setup dwell timer (SUBSTATE_TIMER = 0x40) and advance GAME_SUBSTATE, stage the sprite-object block from the ROM template at 0x385C (plus the 8-byte continuation into SPRITE_BUFFER), then apply the per-board sprite offset selected by BOARD -- 100m an X-column shift of +0x44 and two rivet field nudges, 50m/75m none, 25m a Y-column shift of -4", cert: "seen" },
  0x0da7: { name: "drawBoardLayout", role: "walk the board-layout segment table and draw each segment", cert: "seen" },
  0x0dd3: { name: "loc_0dd3", role: "convert a segment record's second endpoint, compute its run deltas, and dispatch by record kind to the two drawers. kind 0/1 stamps the endpoint caps and hands the body to ROM 0x0e19, the LADDER drawer; kind 2 hands off to ROM 0x0e4f, the GIRDER drawer. Pixel-proven by tile suppression, see mechanisms.md section 5", cert: "seen" },
  0x0e19: { name: "drawLadder", role: "the LADDER drawer -- fill a layout segment's body run with the uniform tile 0xC0, stepping HL by `inc l`, i.e. the raw tilemap COLUMN axis, which under the screen's ROT270 is the DISPLAYED VERTICAL. Proven by pixel suppression on the real ROM under MAME: blanking this routine's writes removes 616 px and they are the LADDERS (the two full-height ladders beside Kong plus eight shorter segments), with not one girder pixel changed", cert: "seen" },
  0x0e2a: { name: "drawSegmentEndCap", role: "stamp a layout segment's endpoint tiles, then advance the table cursor and re-enter the walk", cert: "seen" },
  0x0e4f: { name: "drawGirderSpan", role: "the GIRDER drawer -- stamp a kind-2 run of 0xE0/0xF0 slope-band tiles for a board-layout record, stepping HL by +0x20, i.e. the raw tilemap ROW axis, which under the screen's ROT270 is the DISPLAYED HORIZONTAL. Proven by pixel suppression on the real ROM under MAME: blanking this routine's writes removes 6256 px and they are the GIRDERS (every sloped platform on the board), with not one ladder pixel changed", cert: "seen" },
  0x0ee8: { name: "drawCappedTileColumn", role: "stamp a capped vertical tile run (top cap, body, bottom cap) down the tilemap for a kind-3 board-layout record", cert: "seen" },
  0x0f1b: { name: "fillTileColumn", role: "fill a tilemap column with a kind-selected tile (board records 4/5/6)", cert: "seen" },
  0x0f35: { name: "fillColumnAndContinueWalk", role: "fill a tilemap column from the current cursor, then resume the board-layout walk", cert: "seen" },
  0x0f56: { name: "initBoardState", role: "reset the per-board work RAM, compute the board's bonus/timer values, seed the shared top sprites, then dispatch to the board's object setup", cert: "seen" },
  0x0fd7: { name: "seed25mBoardObjects", role: "build the 25m board's initial object records and their sprite shadows from ROM templates", cert: "seen" },
  0x101f: { name: "seed50mBoardObjects", role: "build the 50m board's object + hardware-sprite records", cert: "seen" },
  0x1087: { name: "seed75mBoardObjects", role: "build the 75m board's object records and their hardware sprite mirror from ROM templates", cert: "seen" },
  0x1131: { name: "seed100mBoardObjects", role: "build the 100m (rivet) board's sprite-object records and their hardware sprite mirror from ROM templates", cert: "seen" },
  0x1186: { name: "seedObjectBlockSprites", role: "seed a 10-record object block's shared sprite field from a ROM template, then build the block's 10 hardware sprite records", cert: "seen" },
  0x11a6: { name: "seedSpriteObjectPair", role: "place a pair of sprite objects at two caller-given positions and emit their hardware sprite records", cert: "seen" },
  0x11d3: { name: "gatherSpriteRecords", role: "build a run of hardware sprite records by gathering four permuted fields out of each object record", cert: "seen" },
  0x11ec: { name: "copyBytePairsStrided", role: "scatter B consecutive source byte-pairs into strided records", cert: "seen" },
  0x11fa: { name: "loc_11fa", role: "scatter a 6-byte source record into a fixed IX record + a 4-byte array", cert: "seen" },
  0x122a: { name: "replicateGroupStrided", role: "copy ONE 4-byte source group into B strided destination slots", cert: "seen" },
  0x123c: { name: "seedMarioActorRecord", role: "spawn Mario's actor record at a board-dependent start, advance the sub-state, and post the follow-up task", cert: "seen" },
  0x127c: { name: "runDeathAnimationSubstate", role: "the death-animation sub-state: service the effect-sprite state machine, then dispatch the death animation on DEATH_ANIM_PHASE. Reached BOTH as attract table 0x0748 entry 4 and as in-game table 0x0702 entry 0x0D", cert: "seen" },
  0x127f: { name: "dispatchDeathAnimationPhase", role: "vector the death animation to its current phase handler (seed / step / hand-off). Grounded: fetched 1:1 with its caller (3256/3256 in a credited run) -- this router IS the whole body of 0x127C. Router slot 3 is structurally unreachable padding, not an arm", cert: "seen" },
  0x128b: { name: "beginMarioDeathAnimation", role: "phase-0 (seed) arm of the death animation: blank the sprite columns, prime DEATH_ANIM_TICKS_LEFT to 13, advance DEATH_ANIM_PHASE and re-arm the gate. Its last instruction (ROM 0x12A8) is the SOLE writer of the death sound line MAME labels 'dead'", cert: "seen" },
  0x12ac: { name: "stepMarioDeathAnimation", role: "phase-1 arm of the death animation: on each 8-frame gate tick, rotate Mario's sprite through four orientations (tile 0x78<->0x79 x flipy<->flipx) and decrement DEATH_ANIM_TICKS_LEFT; at 0, advance DEATH_ANIM_PHASE. Grounded: 13 ticks, 296-frame episode, 43/43 episodes identical", cert: "seen" },
  0x12de: { name: "loc_12de", role: "on sub-state-timer expiry, tear down the finished sub-state's sprite scratch, advance GAME_SUBSTATE, and re-arm the timer to fire immediately", cert: "seen" },
  0x12f2: { name: "losePlayer1Life", role: "spend one of player 1's lives, snapshot their context, then route to the resume interlude or the game-over sequence", cert: "seen" },
  0x1344: { name: "loc_1344", role: "idx-15 in-game sub-state handler: decrement the current player's lives, save the live context to player 2's slot, then branch on lives-left", cert: "seen" },
  0x138f: { name: "loc_138f", role: "timed in-game sub-state transition, branched on player 2's saved context", cert: "seen" },
  0x13a1: { name: "loc_13a1", role: "timer-gated 0x0702 sub-state handler (table idx 0x17)", cert: "seen" },
  0x13aa: { name: "loc_13aa", role: "small in-game state reset: mirror the cabinet DIP into the flip-screen latch, clear the sub-state, and set the player-context word to 1", cert: "seen" },
  0x13bb: { name: "selectPlayer1Context", role: "reset the live player/display context to player 1, single-player, sub-state 0, with the flip-screen latch forced ON", cert: "seen" },
  0x13ca: { name: "loc_13ca", role: "format a packed-BCD score into display digits, then bubble a 3-byte-keyed record up a descending table", cert: "seen" },
  0x141e: { name: "selectPlayerScreenOrAttract", role: "the sub-state-0x14 handler: hold the game-over screen, then bring up the active player's screen or fall back to attract", cert: "seen" },
  0x144f: { name: "selectPlayer2AndComposeScreen", role: "make player 2 the current player, then compose this player's screen", cert: "seen" },
  0x1459: { name: "configureFlipScreenAndComposeScreen", role: "orient the display for the player who is up, step to the next in-game sub-state, and post this screen's draw tasks", cert: "seen" },
  0x1475: { name: "enterAttractMode", role: "reset the machine into attract mode", cert: "seen" },
  0x1486: { name: "runBonusItemValueDisplay", role: "drive the on-board bonus item: its position walk, its animated sprite, and the countdown value shown beside it", cert: "seen" },
  0x15fa: { name: "positionBonusItemSprite", role: "place the on-board bonus-item sprite at its current grid cell", cert: "seen" },
  0x1615: { name: "dispatchBoardClearedInterlude", role: "top dispatcher for the board-advance state, keyed on the board type", cert: "seen" },
  0x1641: { name: "runRivetBoardInterludeFrame", role: "run the effect-sprite state machine, then dispatch the board-render sequence step", cert: "seen" },
  0x1644: { name: "dispatchRivetBoardInterludeStep", role: "vector the board-advance render sequence to its current-step handler", cert: "seen" },
  0x1654: { name: "beginKongRecaptureInterlude", role: "step 0 of the board-advance render sequence: run the interlude's opening tableau (spawnInterludeHeart) -- NOT a board-load or intro-cutscene spawn, stage the first sprite-object animation frame, arm the pose-hold timer, then the shared tail", cert: "seen" },
  0x1662: { name: "advanceInterludeStepAndLiftKongFigure", role: "bump the board-advance sequence step, then (only on the 25m board) subtract 4 from field 3 of every sprite-object record", cert: "seen" },
  0x1670: { name: "stageNextKongPoseWhenHoldExpires", role: "one timer-gated step of the board-advance render sequence", cert: "seen" },
  0x168a: { name: "stageKongClimbPose", role: "one timer-gated step of the board-advance render sequence: re-init the sprite-object block from a ROM template, then tail into the shared advance tail", cert: "seen" },
  0x16a3: { name: "begin50mKongRecaptureInterlude", role: "sequence step 0: spawn init, stamp the fixed ten-record figure over the sprite-object block re-anchored to its previous X, then advance the 0x6388 step", cert: "seen" },
  0x16bb: { name: "dispatchKongWalkFrame", role: "every frame, clear object #1's reversal flag, then route the moving sprite group to bounce/slide/hand-off by its position and travel direction", cert: "seen" },
  0x16d0: { name: "loc_16d0", role: "arm object #1's countdown to expire next even frame (reverse), then slide the group", cert: "seen" },
  0x16d5: { name: "stepKongWalk", role: "drive sub_25f2's object #1, then slide its 10-sprite group one step along X", cert: "seen" },
  0x16e1: { name: "endKongWalkAndAdvanceInterlude", role: "once the moving sprite group reaches its rail region, either reinitialize it or bounce/slide it by its current step sign", cert: "seen" },
  0x16ee: { name: "reloadObjectBlockAndAdvanceStep", role: "reload the board's sprite-object block from its ROM template, patch three record fields, and advance the board-advance step index", cert: "seen" },
  0x1708: { name: "spawnInterludeHeart", role: "the board-cleared interlude's opening tableau, run by both step-0 openers (beginKongRecaptureInterlude on the odd boards, begin50mKongRecaptureInterlude on 50m): silence sound, seed the heart sprite record (code 0x76) plus the blink-sprite code, paint a 3-cell descending colour column, then set the sound-priority pair. NOT a board-load or intro-cutscene spawn -- all 6 fires in a progression run are sub-state 0x16 step 0, with 0 in the opening cutscene and 0 in attract", cert: "seen" },
  0x1732: { name: "climbKongFigureAndBreakHeart", role: "one animation-gated step of the board-advance render sequence", cert: "seen" },
  0x1757: { name: "advanceBoardStepWhenSpritesCleared", role: "one arm of the board-advance sequence: sweep the sprite-object block toward the top (1-in-8 frames), zero the X byte of every record whose Y has passed the top line, and -- only once all ten record X bytes read zero -- arm the wait timer (SUBSTATE_TIMER = 0x40) and step BOARD_ADVANCE_STEP to the next arm of the sequence; while any slot is still occupied it aborts via caller-skip and retries next frame", cert: "seen" },
  0x176c: { name: "cullSpriteObjectsAtTop", role: "clear the X of any sprite-object that has risen to the top of the screen", cert: "seen" },
  0x1783: { name: "allSlotsClear", entry: "allSlotsClearFromRegisters", role: "is a strided table of ten object slots fully cleared?", cert: "seen" },
  0x178e: { name: "advanceToNextBoard", role: "step the board-order pointer to the next board and enter the 'HOW HIGH CAN YOU GET?' interlude", cert: "seen" },
  0x17b6: { name: "loc_17b6", role: "idx 0 of the BOARD_ADVANCE_STEP render sequence: build the initial how-high screen -- silence the sound, set the priority tune (SND_PRIORITY 0x0E for SND_PRIORITY_FRAMES 3), lay two 3-cell descending tile runs, draw four board-layout items (a 5x14 tile block plus a ROM segment table each), then stamp the ten-record sprite-object figure from ROM 0x385C and shift its X column by +0x44 -- then arm the sub-state gate, increment BOARD_ADVANCE_STEP itself (ROM 0x1821) and point SEQ_ADVANCE_PTR at it so the gated advancer drives the rest of the sequence", cert: "seen" },
  0x1826: { name: "fillTileBlock", role: "stamp a fixed 5-wide × 14-tall block of tile 0x10 into the tilemap at the caller's address", cert: "seen" },
  0x1839: { name: "stepSpriteAnimationSequence", role: "advance one step of the BOARD_ADVANCE_STEP-driven sprite animation sequence: on every 8th call it restamps the sprite-object block from one of two ROM figures (0x39CF / 0x39F7, chosen by bit 3 of the sub-counter) and re-applies the +0x44 X shift -- a two-frame alternation at 1/8 rate -- and on the sub-counter's 8-bit wrap it instead stamps the base figure at 0x385C, re-arms the hold timer and hands off to the next sequence step", cert: "seen" },
  0x186f: { name: "loc_186f", role: "one timer-gated step of the board-advance render sequence: stage a sprite-object frame, pulse a sound latch, advance the step", cert: "seen" },
  0x1880: { name: "loc_1880", role: "one step of the board-advance / 'how high' interlude render sequence: descend the sprite-object block, then on arrival build the next scene and advance", cert: "seen" },
  0x18c6: { name: "runRivetBoardFinaleThenAdvanceLevel", role: "runs the rivet board's end-of-board finale and then increments LEVEL -- the rivet-board twin of the ordinary board advance, which does not", cert: "seen", why: "the finale's length is a hard count: the counter it decrements is seeded to 0 and stepped once per dispatch, so a full 8-bit wrap is exactly 256 dispatches, and the progression tape measured exactly 256 on all three 100m boards. It is refutable rather than circular -- that counter has nine other write sites and over two thousand writes per run, including an increment elsewhere, any of which would have broken the exact 256" },
  0x196b: { name: "clearScreenAndSelectSubstate", role: "wipe the whole display, then jump the in-game sub-state index to a computed target", cert: "seen" },
  0x1977: { name: "runAttractDemoFrame", role: "the attract-demo per-frame entry: calls the demo's input script at ROM 0x21EE, then falls into the same cascade runGameplayFrame runs", cert: "seen", why: "predicted to be attract-only and measured so on the real ROM -- a read tap fires it throughout pure attract and EXACTLY ZERO times across a credited game driven by the full-progression tape, while runGameplayFrame fires in both. The zero is the load-bearing half: a total is run-length dependent, an absence is not. Over that same tape run e_1977/e_197a diverge as 0 vs 24214" },
  0x197a: { name: "runGameplayFrame", role: "the shared per-frame update cascade, entered every frame in attract and in play alike; the same body runAttractDemoFrame reaches after its input-script call", cert: "seen", why: "the attract/credited A/B that separates it from runAttractDemoFrame: it fires throughout attract AND under the full-progression tape, and its tape hits spread across b01-b04 and l01-l04, so it is neither board- nor mode-specific -- the presence in both modes is the claim, not a total, which is run-length dependent; and e_197a minus the 0x1E94 caller-skip equals e_1f72 exactly in three environments" },
  0x19d2: { name: "advanceSubstateAndArmTimer", role: "step to the next in-state sub-state and hold it for 0x40 frames", cert: "seen" },
  0x19da: { name: "scanObjectsAtMarioX", role: "broad-phase X test of the per-frame object-collision scan", cert: "seen" },
  0x19ed: { name: "confirmObjectHit", role: "confirm an X-matched object slot is also Y-aligned and still eligible, and if so register the hit for the object-interaction state machine", cert: "seen" },
  0x1a07: { name: "dispatchBonusExpiredStep", role: "run the bonus-expired state machine's current step", cert: "seen" },
  0x1a15: { name: "startBonusExpiredDelay", role: "arm the DELAY phase of the bonus-expired death sequence", cert: "seen" },
  0x1a1e: { name: "bonusExpiredIdle", role: "the idle (do-nothing) arm of the bonus-expired state machine", cert: "seen" },
  0x1a1f: { name: "advanceBonusExpiredStepWhenDelayExpires", role: "the DELAY step of the bonus-expired sequence: hold, then advance once a countdown elapses", cert: "seen" },
  0x1a2a: { name: "advanceSubstateWhenGrounded", role: "hold this sub-state until Mario has landed, then advance to the next sub-state and abort the rest of the frame", cert: "seen" },
  0x1a33: { name: "collectEdgeRivet", role: "the 100m edge-rivet pickup handler: arm at a rivet edge, then on a later frame remove the rivet the player just stepped off", cert: "seen" },
  0x1a4b: { name: "armEdgeRivetPickup", role: "raise the edge-item pickup latch (EDGE_RIVET_ARMED := 1)", cert: "seen" },
  0x1ac3: { name: "dispatchMarioMovement", role: "the movement machine's router: five tests in a fixed priority order (airborne, freeze, hammer, ladder, jump-press, ground). The ORDER is the mechanic -- the hammer arm sits ABOVE both the ladder and jump tests (ROM 0x1AD1 before 0x1AD8 and 0x1ADF) and routes to the ground walk, so those two are never reached and a hammer-carrying Mario can only walk", cert: "seen" },
  0x1ae6: { name: "walkRightWhileHeld", role: "the shared setup of the ground-movement dispatch plus its RIGHT arm: call the horizontal position gate, load P1_INPUT once, then walk right only when the right-limit verdict is clear AND the Right bit is held; everything else falls through to the Left arm", cert: "seen" },
  0x1af5: { name: "walkLeftWhileHeld", role: "the LEFT arm of the ground-movement dispatch: walk Mario one frame left iff the left-limit verdict is clear and the Left bit is held, else fall through to the ladder/climb handler. Consumes the verdict and control word its Right twin loaded", cert: "seen" },
  0x1afe: { name: "armMarioClimbAtLadderEnd", role: "at a ladder end, stamps the ladder-standing pose and this frame's climb-limit pair, arming a climb the movement code may then perform; the hammer state only FORBIDS it here", cert: "seen", why: "the verb is measured, not assumed: in attract the routine stamps the pose and limits roughly 46 times for every climb that actually starts, so it arms rather than starts -- the ratio is the claim, because a total is run-length dependent and this one was measured on a single attract run. The stamped sprite code is the ladder-STANDING frame -- the one written when a climb ends -- not a climbing frame, which refutes the reading that this routine drives the climb" },
  0x1b38: { name: "climbDownWhileHeld", role: "the Down half of the ladder-climb input dispatch: drive Mario's downward climb when Down is held, otherwise hand the frame to the up-climb path", cert: "seen" },
  0x1b45: { name: "climbUpWhileHeld", role: "when the player is holding UP, drive Mario's upward climb this frame", cert: "seen" },
  0x1b4e: { name: "loc_1b4e", role: "commit this frame's ladder-extent limits, then drive the Up-climb", cert: "seen" },
  0x1b55: { name: "tickPostLandingFreeze", role: "count down Mario's post-landing freeze; unfreeze on expiry", cert: "seen" },
  0x1b6e: { name: "initMarioJump", role: "begin Mario's jump: flag him airborne and pick the horizontal launch velocity from the held direction, then commit the arc", cert: "seen" },
  0x1b8a: { name: "launchMarioJump", role: "commit Mario's ballistic jump: write the airborne motion record, set the jump pose, snapshot the take-off height, fire the jump sound", cert: "seen" },
  0x1bb2: { name: "advanceMarioAirborneFrame", role: "airborne frame head: snapshot the pre-motion position, step the ballistic arc one frame, then steer on the horizontal position gate's two-flag verdict", cert: "seen" },
  0x1bd8: { name: "reverseMarioVerticalArc", role: "airborne PLAYFIELD-LIMIT reflection (NOT merely a screen edge -- limitMarioHorizontalTravel's left verdict also fires for an INTERIOR wall: odd BOARD, Y<0x58, X<0x6C, the left end of the top platform on 25m/75m), VERTICAL half: re-base the ballistic arc in place (velocity := 16*frames - velocity, frame count restarted) so the same parabola continues with its vertical step negated; a fall already latched lethal skips the re-base and keeps falling", cert: "seen" },
  0x1bec: { name: "loc_1bec", role: "airborne join point: advance the actor one ballistic frame, then hand the stepped frame to the airborne handler; reached only from the PLAYFIELD-LIMIT clamp block, not from ordinary airborne frames", cert: "seen" },
  0x1bf2: { name: "loc_1bf2", role: "airborne PLAYFIELD-LIMIT reflection, HORIZONTAL half: on the right-limit verdict stamp a leftward half-pixel-per-frame drift and clear the sprite facing bit, then continue into the vertical re-base", cert: "seen" },
  0x1c33: { name: "loc_1c33", role: "the airborne handler's exit tail: bump the arriving counter and, on the single value whose bump wraps to zero (MARIO_AIR_FRAMES == 19), run the hammer-touch latch -- which is why a hammer is grabbed once per jump, not once per frame -- then unconditionally refresh Mario's sprite record", cert: "seen" },
  0x1c3a: { name: "loc_1c3a", role: "tick the airborne object-counter; on the tick that reaches zero settle the landing, otherwise arm the land-check phase and reset the ballistic state", cert: "seen" },
  0x1c4f: { name: "settleMarioOnLanding", role: "settle Mario's state the instant he lands from a jump or fall, commit any pending item pickup, then refresh his hardware sprite record", cert: "seen" },
  0x1c76: { name: "markFatalFallByHeight", role: "condemn the current fall as lethal once Mario has dropped far enough below where he took off, then refresh his sprite record", cert: "seen" },
  0x1c8f: { name: "walkMarioRight", role: "one frame of Mario's RIGHTWARD ground walk: slide one pixel while the step pacer runs; on expiry advance the walk-cycle index through the packed table and begin a new step with the facing bit set", cert: "seen" },
  0x1cab: { name: "walkMarioLeft", role: "one frame of Mario's LEFTWARD ground walk: the mirror of the rightward arm, differing only in the step delta, the walk-cycle table key and the cleared facing bit", cert: "seen" },
  0x1cc2: { name: "beginWalkStep", role: "start a new walk-animation step for Mario", cert: "seen" },
  0x1cd2: { name: "advanceMarioWalkX", role: "advance Mario one pixel along a horizontal walk step", cert: "seen" },
  0x1ceb: { name: "continueWalkStep", role: "carry an in-progress walk step one frame further", cert: "seen" },
  0x1cf2: { name: "climbMarioDown", role: "per-frame driver for Mario's DOWNWARD ladder climb", cert: "seen" },
  0x1d03: { name: "climbMarioUp", role: "drive Mario's upward climb one animation step per frame, paced by the move-step timer", cert: "seen" },
  0x1d11: { name: "advanceClimbStep", role: "advance one climb-animation step for Mario", cert: "seen" },
  0x1d3f: { name: "setClimbSpriteFrame", role: "stamp Mario's climb-animation sprite for one climb step, then flag him on the ladder and refresh his sprite record", cert: "seen" },
  0x1d49: { name: "markOnLadderAndCommitSprite", role: "flag Mario as on a ladder, then refresh his sprite record", cert: "seen" },
  0x1d51: { name: "centerMarioAndCommitClimbStep", role: "the ladder-centering phase of a climb step: snap Mario onto the ladder column, tick the alternating climb footstep, then commit his sprite", cert: "seen" },
  0x1d67: { name: "endClimbAtLadderLimit", role: "finish a ladder climb that has reached a ladder end", cert: "seen" },
  0x1d76: { name: "loc_1d76", role: "the 'sub-step timer still running' branch of the walk/climb animation stepper; conditionally ticks the timer down", cert: "seen" },
  0x1d8a: { name: "tickMoveStepTimer", role: "decrement the player's walk/climb sub-step timer", cert: "seen" },
  0x1d8f: { name: "triggerWalkSound", role: "request Mario's footstep ('walk') sound for 3 frames", cert: "seen" },
  0x1d95: { name: "loc_1d95", role: "commit A into the 0x6225 collection flag, then (off 25m) queue a 3-frame priority sound", cert: "seen" },
  0x1da6: { name: "writeMarioSpriteRecord", role: "refresh Mario's 4-byte hardware sprite record from his live position/sprite state", cert: "seen" },
  0x1dbd: { name: "dispatchEffectState", role: "the router for the effect-sprite state machine held in EFFECT_STATE (0x6340)", cert: "seen" },
  0x1dc9: { name: "armScorePopupAndSelectAward", role: "dispatchEffectState's state-1 handler: unconditionally arm the state-2 countdown (EFFECT_TIMER = 0x40) and advance EFFECT_STATE 1 -> 2, then tail-jump to the effect-sprite setter picked by the FIRST set bit of EFFECT_SELECT's low three bits (bit0 -> pickAwardTierByObjectCount, bit1 -> stageAward300Popup, bit2 -> pickRandomAwardTier) or, if none are set, cue the effect sound and pick by LEVEL (1 -> 300, 2 -> 500, else 800)", cert: "seen" },
  0x1df5: { name: "pickRandomAwardTier", role: "pick one of three effect-sprite setters from two bits of RANDOM", cert: "seen" },
  0x1e00: { name: "stageAward300Popup", role: "load this effect-sprite's (code, task-message) params and hand off to the shared continuation stageAwardPopupAtHitObject", cert: "seen" },
  0x1e08: { name: "stageAward500Popup", role: "stage this effect's (sprite-code, deferred-task) constants, then run the shared effect handler", cert: "seen" },
  0x1e10: { name: "stageAward800Popup", role: "effect-sprite setter: load (B, DE) then hand off to the feeder stageAwardPopupAtHitObject", cert: "seen" },
  0x1e15: { name: "stageAwardPopupAtHitObject", role: "post the queued task, fetch the effect sprite's X/Y from an indirect parameter block, then hand off to the record-stamp tail", cert: "seen" },
  0x1e28: { name: "awardScorePopup", role: "award points and stage the floating score glyph over Mario", cert: "seen" },
  0x1e36: { name: "stampScorePopupSprite", role: "stamp a 4-byte sprite record, then cue a board-gated sound", cert: "seen" },
  0x1e49: { name: "effectStateIdle", role: "the idle (do-nothing) arm of sub_1dbd's EFFECT_STATE (0x6340) router", cert: "seen" },
  0x1e4a: { name: "tickDispatcherCountdown", role: "tick sub_1dbd's state-2 hold timer; reset the dispatcher on expiry", cert: "seen" },
  0x1e57: { name: "checkBoardWonByType", role: "Mario's per-frame board-won position check: decide whether the current board has been won, dispatched by board type, and hand off to the arm that completes it", cert: "seen" },
  0x1e6d: { name: "loc_1e6d", role: "stamp Mario's sprite facing on the board-won path, then commit the board-advance and unwind out of the movement cascade", cert: "seen" },
  0x1e7a: { name: "completeBoardWhenMarioReachesRescueRow", role: "the rescue-row test inside Mario's per-frame position check (sub_1e57): on the ODD boards -- 25m AND 75m, selected by ROM 0x1E5F's `rra` on BOARD bit 0 -- a Mario Y above the rescue row completes the board", cert: "seen" },
  0x1e80: { name: "completeRivetBoardWhenCleared", role: "on a rivet (100m) board, complete the board the frame its last rivet is gone", cert: "seen" },
  0x1e85: { name: "enterBoardAdvanceAndUnwind", role: "commit 'this board is complete': set the board-advance sub-state, then unwind out of the movement cascade", cert: "seen" },
  0x1e8c: { name: "runHitEffectInsteadOfPlay", role: "the effect-latch frame gate: with 0x6350 clear, let the caller run its ordinary frame; with it set, run ONE effect beat and abandon the rest of the gameplay update. The latch suspends play for the duration of an effect", cert: "seen" },
  0x1e94: { name: "loc_1e94", role: "unconditional caller-skip: make the call return past its caller", cert: "seen" },
  0x1e96: { name: "dispatchEffectSequenceStep", role: "effect-sequence router: hand the frame to one of three effect step handlers keyed on EFFECT_SEQ_STATE; the slot index doubles at 8 bits, so states 128/129/130 alias steps 0/1/2", cert: "seen" },
  0x1ea0: { name: "buildEffectSprite", role: "effect-sequence step 0: spawn the hit effect sprite from the collided object's record, then arm the effect countdown and its priority sound", cert: "seen" },
  0x1f09: { name: "flashEffectSpriteThenAdvanceSequence", role: "effect-sequence step 1: a two-stage rate divider that flips a sprite-shadow bit on most beats and hands the sequence to its next step on every fourth", cert: "seen" },
  0x1f23: { name: "animateEffectSpriteThenRearmEffect", role: "effect-sequence step 2: a two-stage rate divider -- EFFECT_SEQ_INNER ticks every dispatch and reloads to 12 on each beat, EFFECT_SEQ_OUTER ticks once per beat and is never reloaded here -- that increments the effect sprite's code byte on every beat but the last, and on the last resets EFFECT_SEQ_STATE to 0, clears the shared scratch byte and re-arms the parent effect state machine (EFFECT_STATE = 1, EFFECT_PARAM_PTR back at EFFECT_SPRITE)", cert: "seen" },
  0x1f46: { name: "beginMarioFall", role: "when the 'ground went away' trigger is armed, drop Mario into a fresh falling state and remember the height he fell from", cert: "seen" },
  0x1f72: { name: "update25mBarrels", role: "the 25m barrel engine's head: walks the ten barrel slots once per frame, servicing each live one and publishing its sprite; returns immediately off board 1", cert: "seen", why: "the board gate is in the routine's own first test and the array it walks is empty on 50m/75m/100m, so a name naming any other board would be refuted by the array being identically zero there" },
  0x1f83: { name: "serviceBarrelSlotIfLive", role: "per-slot gate of the 25m barrel loop: reads the record's active flag and hands a live slot to advanceBarrelMotion, else skips the slot's four buffer bytes and advances", cert: "seen", why: "it writes no memory at all, which refutes the rival reading that it updates the slot; and it has zero absolute references anywhere in the ROM, so it is reached only as the loop's own head" },
  0x1f93: { name: "advanceBarrelMotion", role: "dispatches a live barrel record to its motion arm on the record's +1/+2 state bytes; all five arms are tail-jumps, so the motion it selects is its own continuation", cert: "seen", why: "named for the effect rather than the dispatch because every arm is a tail-jp and none returns here, so the routine's live-out IS the moved barrel; the alternative 'dispatch' reading names the method, which the pipeline's naming rule forbids" },
  0x1fce: { name: "advanceBarrelTileAnimation", role: "advances one barrel's tile animation as it rolls", cert: "seen", why: "board leakage would refute it: a shared object handler would have shown 50m and 75m hits on a tape that spent 1462 fire updates there, and it shows none -- it is confined to the board the barrel engine serves" },
  0x1fe5: { name: "stepBarrelRight", role: "the +X motion arm: BC = 0x0100, increments the record's X, then joins the shared roll tail", cert: "seen", why: "the direction is measured, not inferred: pinning the barrel records' X on the real ROM parks every barrel at the commanded column, and display_col tracks OBJ_X - 15, so the sign of this arm's delta is observable on screen" },
  0x1fef: { name: "stepBarrelLeft", role: "the -X motion arm: BC = 0xff04, decrements the record's X, then falls into the shared roll tail", cert: "seen", why: "same measured basis as stepBarrelRight, with the opposite sign; the two arms' entry counts sum exactly to the shared tail's in both a 150s attract run and a full-progression run" },
  0x1ff6: { name: "advanceRollingBarrel", role: "the shared tail of the two roll arms: carries the barrel one step along its current run and routes it to the ladder detour or an edge arm when the position gates fire", cert: "seen", why: "it has exactly two entries, both roll arms, which is why it is named for the roll and not for the girder; the rival 'along girder' reading is refuted by measurement -- the ladder detour alone is 12.7% of its entries, plus two edge arms, so a girder-only name would misdescribe an eighth of its work (the proportion is quoted rather than the two totals it came from, which are run-length dependent)" },
  0x20ec: { name: "advanceFallingBarrel", role: "advances a barrel that is falling between girders, restarting the gravity ramp at each landing", cert: "seen", why: "a rise on this arm would refute 'falling': the shared ballistic stepper only rises when the launch-speed pair is non-zero, and that pair is traced zero for the record's whole life on this arm (zeroed at release, never restored -- the contact arm discards the value and the other writer touches different fields). NOT CLAIMED: the sibling arm at ROM 0x2053 steps the same arc with a non-zero launch pair and does bounce; it is a different behaviour and must be named separately" },
  0x2104: { name: "retireBarrelAtEndOfRange", role: "retires a barrel that has run out its travel range", cert: "seen", why: "a third entry or a cosmetic-only write would refute it: a byte scan finds exactly two entries, and the arm accounting closes exactly against the other retirement paths with no residue" },
  0x216d: { name: "startBarrelDescentAtLadder", role: "grade a barrel against difficulty, Mario's column and the ladder table and, on a pass, stamp its descent target and start it down the ladder", cert: "seen" },
  0x21ba: { name: "publishBarrelSprite", role: "the shared object-sprite tail: copies the record's four sprite fields into the sprite buffer, then re-enters the loop's advance", cert: "seen", why: "pinning the barrel records' X on the real ROM moves the drawn sprites to the commanded column, so this routine's output is observably what reaches the screen; 13 sites reach it by jp and none can leave a serviced record unpublished" },
  0x21ee: { name: "advanceAttractDemoInput", role: "advance the canned-input script that drives the attract-mode demo", cert: "seen" },
  0x2207: { name: "dispatch50mObjectState", role: "the 50m board-object state-machine dispatcher: gate on the 50m board, pick one of two object records by frame parity, and run the arm for its state", cert: "seen" },
  0x2227: { name: "hold50mObjectParked", role: "the parked (state 0) arm of the dispatch50mObjectState board-object state machine: hold the object still while its dwell timer counts down, advance its state when the timer elapses, and -- only when Mario is standing on the object's column -- stamp the shared flag 0x621a (1 if the dwell just expired, 0 while it is still running)", cert: "seen" },
  0x2243: { name: "marioReachedTargetColumn", role: "has Mario reached the target position? a three-condition hit test", cert: "seen" },
  0x2257: { name: "reportNoHitAndSkipCaller", role: "the 'no hit' tail of the sub_2243 hit test: abort the caller as well and unwind two levels, back to the grandparent", cert: "seen" },
  0x2259: { name: "slide50mObjectDown", role: "one arm of the dispatch50mObjectState board-object state machine: tick this object's timer, step its position counter UP and mirror it on-screen, advance its state at the bottom of travel (the counter's maximum; larger Y is lower on screen)", cert: "seen" },
  0x2281: { name: "stepMarioDownInClimbPose", role: "step Mario down one pixel, held in the climb-down pose", cert: "seen" },
  0x2299: { name: "advance50mObjectStateOnRandomGate", role: "advance a board object to its next state, on a randomised pacing gate", cert: "seen" },
  0x22a2: { name: "raise50mObjectAndPark", role: "one idle-then-raise tick for a BOARD_OBJ_SCRATCH object, resetting it to state 0 when it reaches the TOP of its travel (counter 0x68, its minimum)", cert: "seen" },
  0x22bd: { name: "publish50mObjectYToSprite", role: "mirror the byte at a source pointer into one of two sprite slots, selected by bit 3 of the pointer", cert: "seen" },
  0x22cb: { name: "loc_22cb", role: "seed one object's velocity fields, choosing the source by mode and difficulty", cert: "seen" },
  0x22e1: { name: "loc_22e1", role: "pick an object's velocity magnitude by level, then commit it", cert: "seen" },
  0x22f6: { name: "loc_22f6", role: "set an object's velocity from the RNG", cert: "seen" },
  0x22f9: { name: "loc_22f9", role: "commit a value and its low-bit-derived sign into two object-record fields", cert: "seen" },
  0x2303: { name: "loc_2303", role: "seed one object's step magnitude and its toward-player step direction (the difficulty-3/4 arm of object-velocity init)", cert: "seen" },
  0x231a: { name: "loc_231a", role: "seed one object's toward-player step code and step delta from the horizontal offset to the player (the difficulty-5 arm of object-velocity init)", cert: "seen" },
  0x2333: { name: "snapYToGirder", entry: "snapYToGirderFromRegisters", role: "nudge a coordinate one pixel along the 25m girder slope", cert: "seen" },
  0x236e: { name: "findOppositeLadderEnd", role: "find a key in the ladder (object-parameter) table and return the paired slot at the other end of that ladder, tagged with which end the caller started from", cert: "seen" },
  0x239c: { name: "stepBallisticMotion", role: "advance an airborne actor one frame along its ballistic arc", cert: "seen" },
  0x23de: { name: "advanceBarrelSpriteOrientation", role: "refresh a barrel's two sprite MIRROR bits (bit 7 of OBJ_SPRITE_CODE and OBJ_SPRITE_ATTR) from a packed direction lookup, on a per-object countdown -- one call in four", cert: "seen" },
  0x2407: { name: "loc_2407", role: "spread a packed nibble-pair into a fixed-point value, then subtract a 16-bit operand; returns the difference", cert: "seen" },
  0x241f: { name: "limitMarioHorizontalTravel", role: "horizontal position gate: classify Mario's X into the two-flag (D,E) verdict all three consumers turn into a physical restraint on his X", cert: "seen" },
  0x2441: { name: "loadBoardObjectRecords", role: "scatter this board's ROM object-init records into two parallel work-RAM attribute arrays", cert: "seen" },
  0x24b4: { name: "retireBarrelIntoOilDrum", role: "retires a barrel that has reached the bottom band into the oil drum, and for an alternate-kind barrel also writes the shared cell that ARMS a fire release (the fire itself is spawned later, subject to a live-count cap)", cert: "seen", why: "grounded by A/B on the real ROM: forcing the barrel kind byte to 0 yields 0 fires across three environments against 21/23/29 baseline and 30/35/35 forced to 1, pin verified 195/195 at the consuming instruction; a cleaner 4-arm pin on 0x62B9 (single reader in the ROM) gives 21/0/0/114 with the routine still retiring 19-22 barrels in the zero arms, which separates the retirement from the ignition; captured frames show the object labelled OIL and the drum dark in the zero arm" },
  0x24ea: { name: "update50mMovingObjects", role: "the 50m moving-object subsystem tick", cert: "seen" },
  0x2523: { name: "service50mObjectSpawnRequest", role: "service the 50m moving-object spawn request, paced by a cooldown timer", cert: "seen" },
  0x2591: { name: "advance50mObjectRow", role: "advance and edge-cull the 50m moving-object row", cert: "seen" },
  0x25f2: { name: "update50mConveyorObjects", role: "the 50m board's per-frame object update: gate on the 50m board, then run the three conveyor-object step drivers and carry Mario along his conveyor row", cert: "seen" },
  0x2602: { name: "loc_2602", role: "per-frame driver for the first of sub_25f2's three timed sprite objects", cert: "seen" },
  0x262f: { name: "loc_262f", role: "per-frame driver for the SECOND of sub_25f2's three timed sprite objects", cert: "seen" },
  0x264c: { name: "loc_264c", role: "publish object-2's ±1 step in both polarities and, every 32nd frame, advance its mirrored sprite pair", cert: "seen" },
  0x266f: { name: "loc_266f", role: "ensure object-2's step-direction latch is negative-going, then run the shared publish/animate tail", cert: "seen" },
  0x2679: { name: "loc_2679", role: "on a timer, reverse object-3's step direction; then run the shared tail", cert: "seen" },
  0x268d: { name: "loc_268d", role: "publish object-3's step and, every 32nd frame, advance its sprite pair", cert: "seen" },
  0x26a6: { name: "loc_26a6", role: "step a mirrored pair of animation counters one frame, opposite ways", cert: "seen" },
  0x26de: { name: "reverseStepDirection", role: "flip the sign of a signed direction-step byte at (HL)", cert: "seen" },
  0x26e9: { name: "signStepHalfRate", role: "collapse a direction byte to a ±1 step, every other frame", cert: "seen" },
  0x26fa: { name: "service75mBoard", role: "the 75m per-frame service router: the bottom-of-screen death, then a LEVEL-scaled cadence over the board's object service and its vertical-reposition machine", cert: "seen" },
  0x271e: { name: "loc_271e", role: "thin wrapper: run the vertical-reposition machine, then return", cert: "seen" },
  0x2722: { name: "serviceBoardObjects", role: "service the six board objects for one pass, then publish their positions to the sprite buffer", cert: "seen" },
  0x2745: { name: "dispatchElevatorRideByColumn", role: "the lift-ride machine: gate on the lift flag, then dispatch by Mario's X into the up-mover (band 44..66), the down-mover (108..130), or loc_2766 (start Mario falling, clear the lift flag) -- never observed executing, so what TAKING that arm means is unclaimed", cert: "seen" },
  0x2766: { name: "loc_2766", role: "start Mario falling and clear the edge-reposition flag", cert: "seen" },
  0x276f: { name: "carryMarioUpWithLift", role: "carry Mario UP with the lift (MARIO_Y - 1; larger Y is lower on screen), or kill him if MARIO_Y is already below the 0x71 limit", cert: "seen" },
  0x277f: { name: "killMarioAtEndOfLiftTravel", role: "kill Mario: clear MARIO_ACTIVE and the lift flag 0x6398. All three callers trigger on MARIO_Y -- the two lift arms at their limits, and service75mBoard at MARIO_Y >= 0xF0 with no X-band test, so the caller need not be on a lift", cert: "seen" },
  0x2787: { name: "carryMarioDownWithLift", role: "carry Mario DOWN with the lift (MARIO_Y + 1), or kill him once MARIO_Y reaches the 0xE8 limit", cert: "seen" },
  0x2797: { name: "advanceBoardObjectTravel", role: "advance the six board objects in the 0x6600 array: each active object drifts one pixel vertically toward its limit, then lands or deactivates on arrival", cert: "seen" },
  0x27da: { name: "spawnBoardObject", role: "on the spawn cadence, claim a free object slot and seed a new board object; always tick the cadence timer down", cert: "seen" },
  0x2806: { name: "decrementByteAt", role: "decrement the byte at the given address by one", cert: "seen" },
  0x2808: { name: "killMarioOnObjectCollision", role: "kill Mario when a board object overlaps his hitbox", cert: "seen" },
  0x281d: { name: "recordHammerHitOnObject", role: "test the active special-object record against the board's hazards and, on an overlap, record where it was found", cert: "seen" },
  0x2853: { name: "searchPlayerObjectOverlap", role: "run the current board's object-overlap search for the player and hand its severity code back to the caller", cert: "seen" },
  0x286f: { name: "dispatchBoardCollision", role: "vector a collision test to the current board's handler", cert: "seen" },
  0x2880: { name: "search25mObjectOverlap", role: "the 25m arm of the per-board overlap search: three sweeps (OBJ_ARRAY_67 x10, OBJ_ARRAY_64 x5, OBJ_RECORD_66A0 x1), first hit wins. Grounded: OBJ_SEARCH_COUNT write signature 10.5.1 seen 1218x in attract and 2136x in a 1P game, board 1 only; on board 1 its fetch count equals the board-collision dispatch count exactly (1220/1220, 2140/2140)", cert: "seen" },
  0x28b0: { name: "search50mObjectOverlap", role: "the 50m arm: three sweeps (OBJ_ARRAY_64 x5, OBJ_ARRAY_65A0 x6, OBJ_RECORD_66A0 x1), first hit wins. Grounded both ways: 0 fetches across 18789 attract frames, 4766 fetches on 50m with signature 5.6.1 x4593", cert: "seen" },
  0x28e0: { name: "search75mObjectOverlap", role: "the 75m arm: sweep OBJ_ARRAY_64 x5, then OBJ_ARRAY_65 x10 only if the first misses. Grounded: 3225 fetches on board 3 with signature 5.10 x3221, and 0 fetches on boards 1, 2, 4 and in attract", cert: "seen" },
  0x2901: { name: "search100mObjectOverlap", role: "run one bounding-box collision sweep over the 0x6400 object array", cert: "seen" },
  0x2913: { name: "findCollidingObject", role: "scan an object list for the first record whose bounding box overlaps a reference point on both axes; stop and report a hit, or report the list exhausted", cert: "seen" },
  0x2954: { name: "latchHammerTouch", role: "hammer-touch latch: test Mario against the two-record hammer pair, publish the overlap flag into MARIO_HAMMER_PENDING, drive the pickup sound (a miss clears what a touch set), and mark the matched hammer record", cert: "seen" },
  0x2974: { name: "findHammerOverlappingMario", role: "test whether Mario overlaps either of the two objects in the 0x6680 pair, and report which one", cert: "seen" },
  0x298c: { name: "turnFireAtGroundEdge", role: "reports that a fire has reached the edge of its ground, which is the sole determinant its caller uses to turn the fire around; the probe samples the tile 12 px BELOW the object, not ahead of it", cert: "seen", why: "if the tile test tripped on something common -- a ladder column, the right half of a tile pair -- the result would not be an edge; measured 23 turns in 864 probes, and 0 in 1448 probes in attract, so it fires rarely and only where a ground actually ends. The 12-px-below offset is confirmed three independent ways and is the same axis and offset Mario's own ground test uses" },
  0x2a22: { name: "loc_2a22", role: "constant-binding shim: run the collision search over OBJ_ARRAY_66 (6 records). Grounded board-3-only: 146 fetches on 75m while its caller loc_29af ran 146; on boards 2 and 4 loc_29af ran 3700/2329x and this shim 0x -- the wrapper is gated inside the caller, on the board whose 0x6600 array is live", cert: "seen" },
  0x2a2f: { name: "loc_2a2f", role: "probe the tile 4 px below a moving object and, if the object has reached the sloped girder there, snap its OBJ_Y UP onto the girder surface and report the contact", cert: "seen" },
  0x2a85: { name: "startMarioFallWhenGroundGivesWay", role: "while Mario is in plain grounded contact, look at the tile under his foot and, if the girder there is not level, defer to the slope-footing fall check", cert: "seen" },
  0x2ab4: { name: "decideSlopeGirderFooting", role: "decide whether Mario keeps his footing on an angled girder or the ground has run out and he starts to fall", cert: "seen" },
  0x2acd: { name: "triggerMarioFall", role: "request that Mario begin falling because the ground under him went away", cert: "seen" },
  0x2ad3: { name: "carryMarioOnConveyorRow", role: "carry Mario along whichever 50m conveyor (moving-platform) row he is standing on", cert: "seen" },
  0x2af6: { name: "selectConveyorStepAndMoveMario", role: "pick the drift step for this platform row by Mario's X, then move him", cert: "seen" },
  0x2b02: { name: "moveMarioX", role: "advance Mario's X by the current velocity, then hold it inside the horizontal limits", cert: "seen" },
  0x2b29: { name: "probeMarioDescentLanding", role: "board split at the head of the descent probe: off 25m delegate to the two-point form; on 25m probe a single point and, within three pixels of a surface, snap Mario onto it", cert: "seen" },
  0x2b51: { name: "loc_2b51", role: "a reject exit of the player-vs-tilemap probe cascade; forces the two-level caller-skip so control unwinds past entry_2b1c", cert: "seen" },
  0x2b53: { name: "loc_2b53", role: "the non-25m arm of the player-vs-tilemap descent probe", cert: "seen" },
  0x2b74: { name: "loc_2b74", role: "the reject arm of the tile-probe cascade: hand back a zeroed result and unwind out of the probe and its caller", cert: "seen" },
  0x2b7a: { name: "loc_2b7a", role: "pick the tile-probe's horizontal X-snap arm on the airborne X-velocity, then snap Mario's X to its 8-pixel column and commit it", cert: "seen" },
  0x2b8b: { name: "loc_2b8b", role: "snap the probe's candidate X to its 8-pixel column, then commit it as Mario's position", cert: "seen" },
  0x2b91: { name: "loc_2b91", role: "commit Mario's adjusted X to both the game position and his sprite record", cert: "seen" },
  0x2b9b: { name: "probeTileForLanding", role: "the tile gate at the head of the airborne-descent collision probe", cert: "seen" },
  0x2be1: { name: "resolveAirborneTileLanding", role: "resolve whether Mario's airborne descent has reached a tile surface; on a hit, snap him onto it and abort the collision probe", cert: "seen" },
  0x2c03: { name: "scheduleBarrelRelease", role: "board-1 (25m) periodic bonus-event scheduler: decide, this pass, whether to dispatch into the bonus-event slot-claim cluster and by which route", cert: "seen" },
  0x2c41: { name: "loc_2c41", role: "head of the bonus-event slot-claim cluster: stir the random seed, then route to one of two slot-claim mode entries on the seed's low nibble", cert: "seen" },
  0x2c49: { name: "loc_2c49", role: "one entry of the bonus-event slot-claim cluster (0x2C41): stash mode byte 1, then hand off to the shared slot-claim entry with the caller's bonus value", cert: "seen" },
  0x2c4b: { name: "loc_2c4b", role: "one entry of the bonus-event slot-claim cluster (0x2C41): record the caller's mode byte, then hand off to the shared slot-claim body with that byte bumped by one", cert: "seen" },
  0x2c4f: { name: "armBarrelRelease", role: "one entry of the bonus-event slot-claim cluster (0x2C41): stash the caller's mode byte into engine scratch and raise the entry flag, then gate on BONUS_EVENT_MARK equalling the bonus value passed in -- on a match step the mark down by 8 and scan OBJ_ARRAY_64's five records for the first with a zero active byte, raising bit 7 of BARREL_CLAIM_MODE (the barrel KIND select) if one is free. It does NOT write the slot it finds, and the kind bit is independent of bit 0, the waypoint-table select", cert: "seen" },
  0x2c72: { name: "markNextBarrelAsAltKind", role: "set the top bit of BARREL_CLAIM_MODE, preserving the low bits -- bit 7 is the barrel KIND select (sprite family plus the behaviour arms keyed off record +0x15); it does NOT select the drop path, which is bit 0", cert: "seen" },
  0x2c7b: { name: "loc_2c7b", role: "pick a bonus-event slot-claim cluster entry by testing the caller's stepped value against the bonus", cert: "seen" },
  0x2c86: { name: "loc_2c86", role: "one entry of the bonus-event slot-claim cluster (0x2C41): clear the slot-claim request flag, then hand off to the shared slot-claim entry with mode byte 3", cert: "seen" },
  0x2c8f: { name: "driveBarrelRelease", role: "decides when Kong lets go of the next barrel and hands the claim to the release path", cert: "seen", why: "A/B on the real ROM over the tape's actual 25m window: pinning the two claim cells to 0 takes 2 claims / 2 activations / 3 records to 0 / 0 / 1, both barrels vanish from the screen, everything else is identical, and the end-of-board bonus differs by exactly 2 x 100 -- the two suppressed releases" },
  0x2cb8: { name: "releaseBarrelIntoFreeSlot", role: "the 25m barrel-release slot claim: mark the scanned-free OBJ_ARRAY_67 record occupied, publish it and its sprite destination, latch the cluster event gate, and charge the release against BONUS -- on 25m this routine IS the bonus clock", cert: "seen" },
  0x2ce6: { name: "loc_2ce6", role: "25m barrel-release entry: while four or more bonus steps remain do nothing; below four, blank the X field of the sprite-group record whose index equals the remaining count, then preset the freshly claimed barrel record", cert: "seen" },
  0x2cf6: { name: "stampReleasedBarrelKind", role: "preset a renderer object record's sprite-code/attr/mode (default or alt triple, selected by bit 7 of 0x6382), then fall through into the frame-gated renderer advanceBarrelRelease", cert: "seen" },
  0x2d15: { name: "advanceBarrelRelease", role: "the frame-gated step of the intro string/sprite renderer", cert: "seen" },
  0x2d51: { name: "loc_2d51", role: "reload the render string cursor from RAM, then render the next character", cert: "seen" },
  0x2d54: { name: "stepBarrelAlongReleasePath", role: "the string renderer's per-character body: emit one 4-byte sprite record for the next character of the string, or hand off to the terminator", cert: "seen" },
  0x2d83: { name: "loc_2d83", role: "aim the string renderer at the fixed source string at 0x39CC and emit its first character", cert: "seen" },
  0x2d8c: { name: "activateReleasedBarrel", role: "the string renderer's 0x7F terminator: reinitialise the object record it was building and reload the ten-record sprite-object block", cert: "seen" },
  0x2ddb: { name: "raisePeriodicObjectSpawnRequests", role: "raise two periodic event requests, on 50m/100m, while Mario is alive", cert: "seen" },
  0x2e04: { name: "update75mActorObjects", role: "the actor-object scan loop: on 75m, while Mario is alive, update all ten records of the actor object array", cert: "seen" },
  0x2e12: { name: "advanceSpring", role: "advances one 75m spring: crosses it at 2 px/frame while adding a fixed delta string to its height for the bounce, sounds each bounce, and drops it off the right edge to retire", cert: "seen", why: "pinning the object's displayed-horizontal field on 75m parks it at the commanded column and the zoomed sprite is visibly the spring, which also settles which field is the horizontal axis; the bounce period derived from the ROM delta table matches the spring sound's measured ~25-frame spacing in the audio write traces" },
  0x2e4b: { name: "advanceSpringArcAndDropAtTravelEnd", role: "the spring's per-object body: continues its bounce arc and drops it off the end of its travel", cert: "seen", why: "it is a mid-body label inside the spring routine's own loop, so any name calling it a generic actor handler is refuted by the enclosing routine's own grounded identity -- the spring was confirmed on the real ROM by pinning its displayed-horizontal field and reading the parked sprite" },
  0x2e6c: { name: "mirrorObjectPositionToSprite", role: "mirror the current object's position into its paired sprite record, then advance the per-object scan", cert: "seen" },
  0x2e78: { name: "advanceToNextObject", role: "step the per-object scan on to the next object's records", cert: "seen" },
  0x2e84: { name: "loc_2e84", role: "object update state 4: advance the object's Y by 3, deactivating it once it passes the travel limit, then mirror its position to its sprite", cert: "seen" },
  0x2e9c: { name: "loc_2e9c", role: "animation-string terminator handler: rewind the walk pointer to the string base and fire the wrap sound, then hand off to the object-update convergence point", cert: "seen" },
  0x2ea7: { name: "spawnObjectIntoInactiveSlot", role: "inactive object slot: consume a pending spawn request and bring the slot to life, otherwise just step the scan on", cert: "seen" },
  0x2ed4: { name: "driveHammerSprite", role: "per-frame hammer sprite / background-tune dispatcher", cert: "seen" },
  0x2f43: { name: "updateActiveHammer", role: "advance the active hammer's duration counter one tick and lay down this frame's hammer sprite; when the counter passes its ~512-frame limit, end the hammer", cert: "seen" },
  0x2f7c: { name: "commitSpriteRecordAtMarioOffset", role: "commit an object's on-screen sprite record, positioned at a fixed offset from Mario, and mirror that position back into the object record", cert: "seen" },
  0x2f97: { name: "buildPendingHammerSprite", role: "one build arm of the hammer/object sprite updater: when a hammer is pending, stamp the object's state and appearance, then commit its sprite record", cert: "seen" },
  0x2fb7: { name: "selectHammerSpriteBlinkByTimer", role: "pick which object-sprite build path lays down this frame's record, based on how far the hammer's duration counter has run", cert: "seen" },
  0x2fbe: { name: "blinkHammerSpriteOnFramePhase", role: "choose the object sprite's attribute for this frame's blink phase, then commit the record", cert: "seen" },
  0x2fcb: { name: "tickTimedBoardBonus", role: "pace the bonus countdown on the timed boards (50m / 75m / 100m)", cert: "seen" },
  0x2ff0: { name: "tileAddrForPixel", entry: "tileAddrForPixelFromRegisters", role: "map a screen pixel (y,x) to its tilemap cell address", cert: "seen" },
  0x3009: { name: "nextAnimationStep", entry: "nextAnimationStepFromRegisters", role: "bit-field lookup over a packed 4x2-bit table, keyed by an input byte and a 2-bit selector", cert: "seen" },
  0x304a: { name: "scrollClimbGraphicStep", role: "advance the opening-cutscene climb graphic up one row by one indexed cell-pair, then step the scroll index down", cert: "seen" },
  0x3064: { name: "copyByteDisplaced", role: "copy one byte from an indexed cell to a displaced cell", cert: "seen" },
  0x3069: { name: "advanceSequenceStepWhenTimerExpires", role: "gated indirect step-advance: tick SUBSTATE_TIMER and, on the expiry frame, increment the render-sequence step SEQ_ADVANCE_PTR points at. Grounded: 0 dispatches across 14546 attract frames but 64-128 in EVERY credited game (first at frame 778), and its indirect `inc (hl)` was caught writing BOARD_ADVANCE_STEP at pc 0x306E", cert: "seen" },
  0x306f: { name: "animateSpriteObjectBlock", role: "advance one animation frame of the ten-record sprite-object block, once every eight calls", cert: "seen" },
  0x3096: { name: "xorMaskStridedPair", role: "XOR the 8-bit mask C into two bytes at HL, stride DE", cert: "seen" },
  0x309f: { name: "enqueueTask", role: "post a 2-byte [opcode, argument] message onto the task ring", cert: "seen" },
  0x30bd: { name: "clearSpriteColumns", role: "zero the X byte of four fixed groups of sprite records", cert: "seen" },
  0x30db: { name: "loc_30db", role: "zero the X byte of Mario's sprite record, then a stride-4 run of six more sprite-shadow records", cert: "seen" },
  0x30e4: { name: "clearStridedBytes", role: "zero B bytes at stride 4, walking the LOW address byte only", cert: "seen" },
  0x30ed: { name: "updateFires", role: "the per-frame fire service: runs the difficulty gate, the state scan, the census and the sprite publish in sequence", cert: "seen", why: "its four difficulty guards partition every dispatch exactly (the four arm counts sum to the entry count in both a 150s attract run and a full-progression run), which rules out a second caller and confirms the sequence is the whole of its work" },
  0x30fa: { name: "gateFireUpdateByDifficulty", role: "select which frame-gate arm paces the object update, by DIFFICULTY: 0-1 -> 1/2, 2 -> 5/8, 3-4 -> 3/4, 5+ -> 7/8, with the table clamping anything >= 6 to the last slot", cert: "seen", why: "its four difficulty guards partition every dispatch of the fire service exactly -- the four arm counts sum to the service's entry count in both a 150-second attract run and a full-progression run -- so the thing this selector paces is the fire service and nothing else" },
  0x3110: { name: "loc_3110", role: "frame-phase caller-skip guard: proceed on the odd frames (one of every two)", cert: "seen" },
  0x311b: { name: "loc_311b", role: "frame-phase caller-skip guard: proceed on 5 of every 8 frames", cert: "seen" },
  0x3126: { name: "loc_3126", role: "caller-skip frame-throttle: proceed on three of every four frames", cert: "seen" },
  0x3131: { name: "loc_3131", role: "let the caller proceed on seven of every eight frames; skip it on the eighth", cert: "seen" },
  0x313c: { name: "spawnRequestedFireAndRecolorLiveFires", role: "sweep the five OBJ_ARRAY_64 fire records: tally the live ones into OBJ_LIVE_COUNT, set each live record's OBJ_SPRITE_ATTR (cleared while Mario's hammer is active), service one pending spawn request into a free slot, then return a caller-skip boolean (splice on zero count). It is the only routine that SPAWNS one of these objects during play -- records are also activated outright at board build (seed75mBoardObjects, ROM 0x1087, stamps records 0 and 1 active)", cert: "seen" },
  0x31b1: { name: "advanceLiveFires", role: "walks the live fire records once per frame and advances each", cert: "seen", why: "named for the level it sits at rather than duplicating its caller's name: the chain is the per-frame fire service above it, this walker, and the per-object advance below. Board confinement is the check that could have failed -- on board 1 of the full-progression tape the object scan runs 923 times while this walker runs 0, and it is the ZERO that carries the claim, since the other total moves with the run" },
  0x31dd: { name: "armAlternateFireModeAtHighDifficulty", role: "arm mode 2 in field +0x19 of fire records 1 and 3 (0x6439 / 0x6479) when DIFFICULTY is 3 or more AND a rare entropy draw comes up; the mode itself is named by neither reader and is not asserted here", cert: "seen" },
  0x31f6: { name: "loc_31f6", role: "pick a byte from the two timing-entropy cells: the low two bits of the random accumulator, or the frame counter in the single case those bits are 1", cert: "seen" },
  0x3202: { name: "advanceFire", role: "advances one fire: steps it along its current heading and rerolls the heading when its timer expires", cert: "seen", why: "it is the per-object body beneath the fire service rather than a second service of its own -- the entry-count ratio against the service is a clean integer on 25m and 100m but non-integer on 50m, which is what a per-object body under a varying live count looks like and what a second service would not" },
  0x32bd: { name: "loc_32bd", role: "a three-way object-walker dispatch keyed on the current board", cert: "seen" },
  0x32d6: { name: "loc_32d6", role: "an object's interval down-counter with position-gated reload, then a periodic-timer tick", cert: "seen" },
  0x330f: { name: "tickFireTimerAndRerollDirection", role: "tick one fire's periodic timer; on expiry reload it to 43 and re-roll the object's travel direction on a random bit", cert: "seen" },
  0x333d: { name: "driveFireLadderClimb", role: "drives a fire's climb up or down a ladder", cert: "seen", why: "the climb states not being movement states would refute it: the vertical mover, which is reachable only from those states, tracks them exactly" },
  0x33a1: { name: "loc_33a1", role: "the guard at the head of the movement path, with TWO different skips: a closed board gate returns ordinarily, while an object risen above the line (record +0x0f < 89) skips the caller entirely", cert: "seen" },
  0x33ad: { name: "walkFireOneStep", role: "steps a fire one position along its current heading", cert: "seen", why: "swapped direction arms would refute it -- the caller writes one heading at the left screen bound and the other at the right, and reading the arms backwards would drive fires off the screen at both edges instead of turning them" },
  0x33c3: { name: "settleFireOnGirderSlope", role: "settles a fire's height onto the slope of the girder it is standing on", cert: "seen", why: "a third caller would refute the reading that this is the turn path's tail: a byte scan finds exactly one call site, on the turn path, which is what the entry-count gap over the walk step accounts for" },
  0x33e7: { name: "loc_33e7", role: "advance an object's sprite animation, then nudge its step counter up or down according to the object's state", cert: "seen" },
  0x3409: { name: "stepObjectSpriteFrame", role: "advance an object's animation sprite tile on a period-2 timer, flipping a bit at every sixteenth step", cert: "seen" },
  0x342c: { name: "loc_342c", role: "start or resume one object's scripted position walk, advance its X one step, then hand to the shared table-walk tail", cert: "seen" },
  0x3445: { name: "loc_3445", role: "advance one object's table-driven position walk, or finalize it at the end of the table", cert: "seen" },
  0x3478: { name: "loc_3478", role: "start-or-continue one object's table-driven position walk, marching the object's X in a chosen direction and deferring the per-frame Y to the shared tail", cert: "seen" },
  0x34b9: { name: "loc_34b9", role: "seed an object record's paired position fields from one of two ROM template tables (skipped on board 3)", cert: "seen" },
  0x34f3: { name: "publishFireSprites", role: "publish the five fire records (OBJ_ARRAY_64) into five 4-byte sprite records in the DMA shadow buffer at 0x69D0", cert: "seen" },
  0x3e70: { name: "pickAwardTierByObjectCount", role: "pick one of three effect-sprite parameter pairs from the low bits of A, then hand off to the Mario-anchored record-stamp tail loc_1e28", cert: "seen" },
  0x3e88: { name: "dispatchBoardOverlapSearch", role: "vector to the current board's collision-search arm, handing it the caller's bounds word across the dispatch", cert: "seen" },
  0x3e99: { name: "loc_3e99", role: "the board-1 arm of the overlap-search dispatch: pop the caller's bounds word, then count Mario overlaps across OBJ_ARRAY_67 x10 and OBJ_ARRAY_64 x5 into one counter, and grade the total into the thermometer mask 0/1/3/7 that EFFECT_SELECT walks bit by bit", cert: "seen" },
  0x3ec3: { name: "countObjectOverlaps", role: "count how many objects in an array overlap a probe point, within a per-object rectangular window", cert: "seen" },
  0x3f24: { name: "stampFixedTilePair", role: "paint a fixed two-tile decoration into the tilemap", cert: "seen" },
  0x3fa0: { name: "loc_3fa0", role: "board-setup prelude: stamp the 50m-only tiles, then run the board-setup continuation", cert: "seen" },
  0x3fa6: { name: "stamp50mBoardTiles", role: "during board setup, stamp four tilemap cells, but only on the 50m conveyor board (board 2)", cert: "seen" },
  0x3fc0: { name: "pinMarioClimbPose", role: "pin a fixed climb pose into Mario's hardware sprite record and hand back a pointer to that record's Y field", cert: "seen" },
};

// ── Stack scratch ────────────────────────────────────────────────────────────
// Dead stack region, excluded from the memory-equivalence compare (a mistimed vblank NMI
// pushes a PC here that is overwritten before it is read). Bounds from SP low-water-mark.
export const STACK_SCRATCH = { lo: 0x6be0, hi: 0x6c00 };

// ── Jump-table dispatch-target entry addresses (loc_00ca whitelist) ───────────
export const POWER_ON_INIT_ADDR = 0x01c3; // powerOnInit
export const RUN_ATTRACT_STATE_ADDR = 0x073c; // runAttractState
export const DISPATCH_CREDITED_SUBSTATE_ADDR = 0x08b2; // dispatchCreditedSubstate
export const DISPATCH_IN_GAME_SUBSTATE_ADDR = 0x06fe; // dispatchInGameSubstate
export const CONFIGURE_FLIP_SCREEN_AND_SELECT_SUBSTATE_ADDR = 0x0986; // configureFlipScreenAndSelectSubstate
export const RESTORE_PLAYER_1_CONTEXT_ADDR = 0x09ab; // restorePlayer1Context
export const ARM_TWO_PLAYER_BOARD_SETUP_ADDR = 0x09d6; // armTwoPlayerBoardSetup
export const RESTORE_PLAYER_2_CONTEXT_ADDR = 0x09fe; // restorePlayer2Context
export const LOC_0A1B_ADDR = 0x0a1b; // loc_0a1b
export const COMPOSE_SCREEN_AND_ADVANCE_SUBSTATE_ADDR = 0x0a37; // composeScreenAndAdvanceSubstate
export const CLEAR_SCREEN_AND_SELECT_INTRO_ADDR = 0x0a63; // clearScreenAndSelectIntro
export const DISPATCH_INTRO_CUTSCENE_STEP_ADDR = 0x0a76; // dispatchIntroCutsceneStep
export const BUILD_HOW_HIGH_SCREEN_ADDR = 0x0bda; // buildHowHighScreen
export const BUILD_BOARD_WHEN_TIMER_EXPIRES_ADDR = 0x0c91; // buildBoardWhenTimerExpires
export const SEED_MARIO_ACTOR_RECORD_ADDR = 0x123c; // seedMarioActorRecord
export const RUN_DEATH_ANIMATION_SUBSTATE_ADDR = 0x127c; // runDeathAnimationSubstate
export const LOSE_PLAYER_1_LIFE_ADDR = 0x12f2; // losePlayer1Life
export const LOC_1344_ADDR = 0x1344; // loc_1344
export const LOC_138F_ADDR = 0x138f; // loc_138f
export const LOC_13A1_ADDR = 0x13a1; // loc_13a1
export const LOC_13AA_ADDR = 0x13aa; // loc_13aa
export const SELECT_PLAYER_1_CONTEXT_ADDR = 0x13bb; // selectPlayer1Context
export const SELECT_PLAYER_SCREEN_OR_ATTRACT_ADDR = 0x141e; // selectPlayerScreenOrAttract
export const RUN_BONUS_ITEM_VALUE_DISPLAY_ADDR = 0x1486; // runBonusItemValueDisplay
export const DISPATCH_BOARD_CLEARED_INTERLUDE_ADDR = 0x1615; // dispatchBoardClearedInterlude
export const CLEAR_SCREEN_AND_SELECT_SUBSTATE_ADDR = 0x196b; // clearScreenAndSelectSubstate
export const RUN_GAMEPLAY_FRAME_ADDR = 0x197a; // runGameplayFrame
export const RESTART_ATTRACT_DEMO_AT_25_M_ADDR = 0x0763; // restartAttractDemoAt25m
export const COMPOSE_ATTRACT_TITLE_SCREEN_ADDR = 0x0779; // composeAttractTitleScreen
export const CLEAR_SCREEN_AND_ADVANCE_SUBSTATE_ADDR = 0x07c3; // clearScreenAndAdvanceSubstate
export const LOC_07CB_ADDR = 0x07cb; // loc_07cb
export const CLEAR_SUBSTATE_WHEN_TIMER_EXPIRES_ADDR = 0x084b; // clearSubstateWhenTimerExpires
export const RUN_ATTRACT_DEMO_FRAME_ADDR = 0x1977; // runAttractDemoFrame
export const ENTER_CREDIT_SCREEN_ADDR = 0x08ba; // enterCreditScreen
export const COMMIT_GAME_START_ADDR = 0x08f8; // commitGameStart
export const SETUP_INTRO_CUTSCENE_STEP_ADDR = 0x0a8a; // setupIntroCutsceneStep
export const RUN_INTRO_CLIMB_STEP_ADDR = 0x0abf; // runIntroClimbStep
export const ANIMATE_INTRO_CLIMB_STEP_ADDR = 0x0ae8; // animateIntroClimbStep
export const LOC_0B06_ADDR = 0x0b06; // loc_0b06
export const LOC_0B68_ADDR = 0x0b68; // loc_0b68
export const RUN_INTRO_ROAR_STEP_ADDR = 0x0bb3; // runIntroRoarStep
export const ADVANCE_SEQUENCE_STEP_WHEN_TIMER_EXPIRES_ADDR = 0x3069; // advanceSequenceStepWhenTimerExpires
export const BEGIN_MARIO_DEATH_ANIMATION_ADDR = 0x128b; // beginMarioDeathAnimation
export const STEP_MARIO_DEATH_ANIMATION_ADDR = 0x12ac; // stepMarioDeathAnimation
export const LOC_12DE_ADDR = 0x12de; // loc_12de
export const BEGIN_KONG_RECAPTURE_INTERLUDE_ADDR = 0x1654; // beginKongRecaptureInterlude
export const STAGE_NEXT_KONG_POSE_WHEN_HOLD_EXPIRES_ADDR = 0x1670; // stageNextKongPoseWhenHoldExpires
export const STAGE_KONG_CLIMB_POSE_ADDR = 0x168a; // stageKongClimbPose
export const BEGIN_50_M_KONG_RECAPTURE_INTERLUDE_ADDR = 0x16a3; // begin50mKongRecaptureInterlude
export const DISPATCH_KONG_WALK_FRAME_ADDR = 0x16bb; // dispatchKongWalkFrame
export const CLIMB_KONG_FIGURE_AND_BREAK_HEART_ADDR = 0x1732; // climbKongFigureAndBreakHeart
export const ADVANCE_BOARD_STEP_WHEN_SPRITES_CLEARED_ADDR = 0x1757; // advanceBoardStepWhenSpritesCleared
export const ADVANCE_TO_NEXT_BOARD_ADDR = 0x178e; // advanceToNextBoard
export const LOC_17B6_ADDR = 0x17b6; // loc_17b6
export const STEP_SPRITE_ANIMATION_SEQUENCE_ADDR = 0x1839; // stepSpriteAnimationSequence
export const LOC_186F_ADDR = 0x186f; // loc_186f
export const LOC_1880_ADDR = 0x1880; // loc_1880
export const RUN_RIVET_BOARD_FINALE_THEN_ADVANCE_LEVEL_ADDR = 0x18c6; // runRivetBoardFinaleThenAdvanceLevel
export const SEARCH_25_M_OBJECT_OVERLAP_ADDR = 0x2880; // search25mObjectOverlap
export const SEARCH_50_M_OBJECT_OVERLAP_ADDR = 0x28b0; // search50mObjectOverlap
export const SEARCH_75_M_OBJECT_OVERLAP_ADDR = 0x28e0; // search75mObjectOverlap
export const SEARCH_100_M_OBJECT_OVERLAP_ADDR = 0x2901; // search100mObjectOverlap
export const LOC_3110_ADDR = 0x3110; // loc_3110
export const LOC_311B_ADDR = 0x311b; // loc_311b
export const LOC_3126_ADDR = 0x3126; // loc_3126
export const LOC_3131_ADDR = 0x3131; // loc_3131
export const LOC_3E99_ADDR = 0x3e99; // loc_3e99
