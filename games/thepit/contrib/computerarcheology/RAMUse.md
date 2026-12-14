![The Pit](thepit.jpg)

# RAM Usage

Work RAM lives at `0x8000`–`0x87FF`. Each name below describes the cell by its role in
the running game; the hex address is the stable identity. Cells that share a byte, or
whose role is only partly pinned, carry a terse caveat.

>>> memory

| Address | Name | Description |
| --- | --- | --- |
| 8000 | creditCount | Credit counter; banked from the coin lines (clamp 9), spent on start; the corruption-watchdog anchor |
| 8001 | gameState | 0 attract / 1 one-player / 2 two-player / 3 credit-standby / 4 attract-demo |
| 8002 | activePlayer | Active player index (1 or 2); read on the P1/P2 handoff |
| 8003 | coinSwAccum | Coin switch (IN1 bit0) edge-detect accumulator; a completed pulse banks a credit |
| 8004 | start1SwAccum | 1P-start switch (IN1 bit2) edge accumulator; a pulse pays a credit + starts a 1P game |
| 8005 | start2SwAccum | 2P-start switch (IN1 bit1) edge accumulator; starts a 2P game |
| 8006 | secondsPrescaler | Per-frame down-divider reloaded to 60 (twin of frameCounterPrescaler 0x8007); its once-per-second rollover decrements 0x800f. |
| 8007 | frameCounterPrescaler | /60 down-divider; on rollover reloads 60 and ticks playPhaseCounter |
| 8009 | frameWaitCountdown | Per-frame countdown decremented by the vblank NMI; armed + busy-waited to 0 by the frame-wait |
| 800a | loopCounter | General loop down-counter (setup-repeat, screen-hold); also the board-complete bonus count 5/10/15 |
| 800b | demoSteerServiceTimer | 30-frame reload countdown inside the attract demo's player-steering classifier ($03E8 / steerDemoPlayer); when it hits 0 it reloads to 0x1e and fires the classifier's periodic housekeeping call (0x48c4). |
| 800c | demoSteerBandHint | Cached maze-region index in the demo-steer classifier: a stationary demo player re-tests only the boundary block for the region it was last in; a block that heads a new region rewrites this hint to that region's index. |
| 800d | prngLow | 16-bit LFSR PRNG state, low byte — also the returned random draw |
| 800e | prngHigh | PRNG state high byte |
| 800f | secondsDownCounter | write-only once-per-second down-counter (secondsPrescaler rollover decrements it); no consumer reads it; vestigial. |
| 8010 | playPhaseCounter | Board-startup ramp + master gate: enemies 1&2 run at >=8, enemy-3 + mountain erosion at >=0x0a |
| 8011 | mainLoopDelay | Per-frame busy-wait length = loopDelayBase - level; wraps to a ~17x crawl at level 10 |
| 8012 | colourTestFill | Colour-test screen per-pass fill-colour byte; also the 0x80->0xFF pass loop counter (each pass floods colour RAM 0x8800-0x8BFF with this value). |
| 8015 | in1Debounced | Debounced IN1 (coin/start): stable value latched after two equal reads of 0xa800 |
| 8016 | in1Prev | Previous IN1 sample, rolled each frame for the debounce compare |
| 8018 | in0Debounced | Debounced IN0 (joystick + dig/fire); movement/action code reads this, not the raw port |
| 8019 | in0Prev | Previous IN0 sample, rolled for the debounce |
| 801a | playerAnimPhase | Player packed animation/command phase (wind-up countdown high bits, move command low bits) |
| 801b | demoSteerDir | Attract-demo synthetic steering (one-hot 01/02/04/08); read in place of the stick at gameState >=3 |
| 801c | creditMirrorA | Redundant copy of creditCount, cross-checked by the corruption watchdog |
| 801d | gameModeShadowA | Write-only copy of the game mode (1 or 2 players), stored alongside gameState and gameModeShadowB when a start is paid for; never read. |
| 801e | soundHead | Sound-command ring WRITE/head index (mod 8) |
| 801f | soundTail | Sound-command ring READ/dequeue index (mod 8) |
| 8020 | soundRing | Sound-command ring buffer base (8 slots); enqueue writes (code ors 0x80) at head |
| 8028 | level | Current player's level/round counter (inits 1, +1 per clear); every difficulty subsystem scales off it |
| 8029 | player1LevelBackup | Player 1's backup copy of the level field (offset 0 of the interleaved [working,P1,P2] per-player record based at level 0x8028). |
| 802b | menLeft | Active player's working lives; game-over gate is this reaching 0 (P1/P2 backups 802c/802d kept hex) |
| 802c | player1MenBackup | Player 1's backup copy of the working man count menLeft (field 1, offset 3 of the interleaved player record). |
| 802d | player2MenBackup | Player 2's backup copy of the working man count (field 1, offset 3 of P2's record). |
| 8031 | scoreLo | Low packed-BCD byte of the active score (all score is displayed x100) |
| 8034 | scoreHi | High packed-BCD byte of the active score, paired with 8031 |
| 8037 | scoreDisplayLow | Low byte of a 16-bit score value staged per high-score record for digit unpacking |
| 8038 | scoreDisplayHigh | High byte of that staged 16-bit score value |
| 8039 | highScoreTable | Base/top rank of the descending 3-entry high-score table (5-byte records: 3 initials + 16-bit value) |
| 803e | highScoreRank2Entry | second-rank record of the descending 3-entry high-score table (highScoreTable + 5); 5-byte record = 3 initials + 16-bit score; this is the record's first byte. |
| 8043 | highScoreRank3Entry | third-rank record of the high-score table (highScoreTable + 10); 5-byte record = 3 initials + 16-bit score; record's first byte. |
| 8048 | variant | Board/entry variant selector read at round setup and by the fill dispatch (role weakly pinned) |
| 804b | initialsRemaining | High-score initials-entry down-counter (seeded 3, ->0 ends entry) |
| 804c | coinsPerCreditA | DSW coin cost for coin line 2 (0 = free play) |
| 804d | coinsPerCreditB | DSW coin cost for coin line 3 |
| 804e | loopDelayBase | DSW main-loop pacing base that mainLoopDelay derives from |
| 804f | stepTimerBase | DSW-decoded base that seeds the mountain-erosion step timer (804f - 4*level) |
| 8050 | cocktailFlipInvertShadow | Write-only copy of the decoded cocktail flip-invert DIP bit (dsw&0x10); the flip decode keeps the bit in a register, not this cell. |
| 8051 | spriteCoordBias | flipBit<<1 (= 0x02 when flipped): a +2 sprite-Y nudge, NOT the screen flip itself |
| 8052 | cocktailFlipFollowsPlayerShadow | write-only shadow of the decoded cocktail flip-follows-player DIP bit (dsw&0x20); never read. |
| 8053 | startingMen | DSW starting lives ((dsw&0x40)?4:3); seeds menLeft |
| 8055 | plotRunLength | Run length (cells) for the shared down-column tile/colour plotter |
| 8057 | boardMode | Board/entry-select mode byte the multi-door entry family stows before the shared body |
| 8058 | tileCol | Tile-cell COLUMN byte fed to the (row,col)->tilemap-offset calc |
| 8059 | tileRow | Tile-cell ROW byte fed to the tilemap-offset calc |
| 805a | tilemapOffset | 16-bit tilemap offset 32*row+col; consumed to derive the colour/video write cursors |
| 805c | glitterCountdown | Free-running 8->1 countdown pacing the jewel-glitter cell recolour |
| 805e | colourRamCursor | 16-bit colour-RAM write cursor (tilemap offset + 0x8800), walked down-column by the fillers |
| 8060 | videoRamCursor | 16-bit video-RAM write cursor (tilemap offset + 0x9000), the pair of colourRamCursor; staged by deriveTileWriteCursors and walked down-column by copyTileColumn/copyCappedTileColumn. |
| 8065 | mountainErodePtr | 16-bit VRAM cursor for mountain erosion (seed 0x9104, +0x20/step writing tile 0x31) |
| 8067 | mountainErodeTimer | Per-step erosion countdown, armed level-scaled (804f - 4*level, faster every level) |
| 8068 | playerY | Player Y (game-space work-Y); renders screen-HORIZONTAL under ROT270; drives the tilemap row |
| 8069 | playerFacing | Player facing + sprite-frame code (bit7 = horizontal mirror); selects the laser direction |
| 806a | playerSpriteAttr | Player sprite attribute byte (palette bits0-2 + priority bit3) |
| 806b | playerX | Player X (game-space work-X); renders screen-VERTICAL under ROT270; drives the tilemap column |
| 806c | playerStepY | Player per-frame Y step, added to / subtracted from playerY |
| 806d | playerStepX | Player per-frame X step, added to / subtracted from playerX |
| 806e | playerCellPtr | 16-bit pointer to the player's current video-RAM display cell |
| 8070 | objectStartStateSeed | write-only byte in the object start-state seed block, stamped to 1 at round (re)init; no reader, role undetermined. |
| 8071 | playerTileCol | Tilemap COLUMN cell under the player (from playerX>>3); low part of the 806e cell pointer |
| 8073 | playerTileRow | Tilemap ROW cell under the player (from playerY); *0x20 major part of the 806e cell pointer |
| 8075 | objectMotionMode | Signed per-frame motion mode of the tracked object/actor: dispatcher branches on its sign; each stepper then rewrites it with the derived sub-tile phase, so it also carries the walk phase; 0 = at rest. |
| 8076 | prizeGate | Latch set by under-tile 0x26 — the prerequisite that unlocks the diamond pickup (NOT the 0x27 goal path) |
| 8077 | pitCrossActive | Sticky Pit-crossing flag set at goal tile 0x27; gates boarding the ship + disables the laser; awards no points |
| 8078 | treasureCollected | Set nonzero on a diamond pickup; the top-rung completion gate reads it (byte also reused by dig/twin-actor — coupling unproven) |
| 8079 | playerActive | Presence flag for the player object (0 none / 0xff present) |
| 807a | lockedColumn | Column the active/tracked object is locked (committed) to; 0 = free. |
| 807b | boardEndPhase | End-of-board state when the mountain is gone: 0 idle / 1 escape (-> rescue ship -> level advance) / >=2 done |
| 807c | transitionTimer | Master board-transition countdown; on expiry vectors to lose-a-life OR advance-a-level |
| 807d | postTransitionMode | Death-vs-advance selector read at transitionTimer expiry: 0 lose a life / 1 advance a level |
| 807e | carveSeamLeft | Flag set when a dug channel abuts the object's tile column on one side (left/right assignment rotation-ambiguous) |
| 807f | carveSeamRight | Mirror seam flag for the opposite move arm |
| 8080 | moveBlockFlag | Movement blocker: a falling rock/arrow overlapping the player sets it and freezes climbing (hazards block, don't kill) |
| 8081 | crystalCount | Crystals collected (tile 0x3a); award +1000 displayed; board-complete bonus threshold ==4 (4 per board) |
| 8082 | diamondCount | Diamonds collected (tiles 0x3b/3c/3d); award +2000 displayed; bonus threshold ==3 (3 per board) |
| 8083 | enemyWorkX | Horizontal position byte (offset 0, the base) of the enemy/object work-slot scratch record; stepped one pixel by the left/right movers and drives the walk-frame phase. |
| 8084 | enemyWorkSprite | Sprite/orientation byte of whichever enemy is ldir'd into the shared work slot; enemy-catch sets 0x17 |
| 8085 | enemyWorkAttr | Sprite attribute/color byte (offset 2) of the enemy work-slot record; color-cycled by advanceDormantMover (v+1 & 0xf7, holding priority bit3 clear), then copied back to the live enemy's attribute. |
| 8086 | enemyWorkY | Vertical / sub-row position byte (offset 3) of the enemy work-slot record; stepped one pixel by the up/down movers and used as the tile-probe row alignment. |
| 8089 | probeCellPtr | 16-bit tilemap cell pointer (base 0x9000) the enemy tile-probe helpers deref +-0x20/row |
| 808b | enemyActionTimer | Mover-record cadence/dwell countdown every mover routine drives (record offset 8) |
| 808d | subtilePhase | Sub-tile phase / probe-table row index derived from the enemy's pixel position |
| 8090 | enemyWorkState | Signed state byte of the enemy in the work slot; also the laser-kill death marker (parked 0xc0 -> respawn) |
| 8091 | enemyWorkMovePeriod | Working-block mover cadence reload period |
| 8092 | enemyWorkDir | Published travel-direction index (0/1/2/3) stamped by the four direction presets |
| 8093 | enemyWorkTargetCol | Working-block mover target column it steers toward |
| 8094 | reactionObjX | playerY-paired position of the reaction/laser sprite entity (sprite record byte0); box-tested vs enemies |
| 8095 | reactionObjCode | Sprite/frame-code byte (byte1) of the reaction object's record |
| 8096 | reactionObjAttr | Attribute/anim byte (byte2) of the reaction record |
| 8097 | reactionObjY | playerX-paired position of the reaction/laser entity (sprite record byte3) |
| 809a | laserScanPtr | 16-bit tilemap cell the horizontal laser/terrain-scan walker samples (steps -0x20/frame) |
| 809c | reactionResetCompanionSeed | write-only byte set to 1 in the round-start reaction-state reset; no reader, role undetermined. |
| 809e | scrollSubphase | Sub-tile column phase selecting the ROM stop-tile slice for the laser/scroll |
| 80a1 | laserState | Laser-bolt state: 0 ready / +8 flying right / 0xf8 flying left / 1 spent (one bolt in flight) |
| 80a2 | reactionState | Per-object reaction/animation selector: 0 idle, 1-4 a collision/dig/push reaction armed; also a busy-lock |
| 80a3 | reactionPeriod | Reload/period constant (0x18 = 24) for the reaction step timer reactionTimer (0x80a4); read to re-arm the timer each time a reaction is armed. |
| 80a4 | reactionTimer | Reaction step/animation countdown (reload from period 80a3); value 0x18 cues a sound |
| 80a5 | curTile | Saved current tile under the object |
| 80a6 | aheadTileRaw | Raw tile code of the cell one step AHEAD/neighbouring the object, recorded before the table-0x1ce0 classification lookup that produces the classified nextTile (0x80a8). |
| 80a7 | expectedTile | The object cell's table-resolved expected tile; cross-checked vs curTile to detect a change |
| 80a8 | nextTile | Next-tile slot, pre-cleared before classify |
| 80a9 | hazardX | X of the falling-hazard / dig-carve target cell (shared record; bbox-compared vs the player) |
| 80aa | hazardState | State/phase AND sprite SHAPE of the falling-hazard/dig object: 0x10 falling (down-arrow) / 0x30 resting / 0x09 done |
| 80ab | hazardType | Falling-hazard COLOUR (not glyph): 0x06 rock / 0x07 arrow — same shape, different palette; resting seed = 0x07 |
| 80ac | hazardY | Y of the same hazard record; advances +1/frame while falling |
| 80af | carveCellPtr | 16-bit VRAM cell pointer for the dig-carve / falling-hazard object -- the live cell being drawn/erased; dereferenced through IX. |
| 80b1 | digObjTimer | Dig-carve object countdown/animation timer; shared — also the falling-hazard lifetime |
| 80b6 | stagedTargetX | Staged X coord (reactionObjX-4) promoted into hazardX at commit |
| 80b9 | stagedTargetY | Staged Y coord (playerX grid-snapped) promoted into hazardY at commit |
| 80ba | stagedCellPtr | 16-bit copy of playerCellPtr saved at spawn, reloaded into the live carve cursor at commit |
| 80bc | stagedDigTimer | Staged dig timer (reactionPeriod<<1) promoted into digObjTimer at commit |
| 80bd | hazardActiveCount | Number of falling hazards currently live (0 = none); bounds the drop machinery |
| 80be | stagedTargetXMirror | write-only mirror of the staged dig-target column (stagedTargetX), written by commitDigEntity; never read. |
| 80bf | stagedDigSpriteId | Staged classified dig-entity id, stamped into the tilemap cell before the carve cursor at commit |
| 80c0 | digObjSubtype | Sub-type of the committed dig entity (0 plain / 2 special: arm timer + patch neighbour tiles to 0xc1) |
| 80c1 | digCollisionState | Arm/capture state of the carve object (0 idle / 1 armed / 2 latched); gates dispatch |
| 80c2 | digObjTimerReload | Reload/lifetime constant (seeded 0x20) copied into the dig-carve/falling-hazard lifetime timer digObjTimer (0x80b1) when the object spawns. |
| 80c3 | dropQueue | Base of the 24-slot pending-spawn column queue (12 left paired to 12 right) |
| 80db | chamberCreatureX | Left-chamber creature X (byte0); horizontal bounce in [0x19,0x38) (velocity 80df) |
| 80dc | chamberCreatureFrame | Creature sprite frame toggled 0x38<->0x39 every 8 frames |
| 80dd | chamberCreatureAttr | Creature sprite byte2 attribute (color low bits + priority) |
| 80de | chamberCreatureFallY | Creature's own accelerating fall-Y (step 80e0), clamped 0x86 then RNG-reseeded (drops and resets; no separate shell) |
| 80df | chamberCreatureXVelocity | Horizontal bounce velocity (+1 / -1 = 0xff) of the left-chamber creature; added to chamberCreatureX (0x80db) each frame, sign flipped at the bounce bounds. |
| 80e0 | chamberCreatureFallStep | Accelerating vertical fall step/velocity for chamberCreatureFallY (0x80de); pre-incremented each frame (start 0xfc = -4, so it rises then accelerates down), reset when the creature re-drops. |
| 80e1 | patternSourcePtr | 16-bit scratch holding the source pointer into tile-pattern table 0x3048 for the Pit floor-reveal / chamber pattern copy; stored then reloaded into IX. |
| 80e3 | chamberCreatureAnimPhase | Creature frame-clock down-counter mod 8; reloads 8 on wrap, toggles the frame |
| 80e4 | pitFloorRevealPeriod | Level-derived reload period (7..3) for the Pit sliding-floor reveal gate |
| 80e5 | pitFloorRevealGate | Per-column frame-gate down-counter; on wrap reveals one Pit floor column |
| 80e6 | pitFloorRevealCursor | Byte offset into tile-pattern table 0x3048, stepped back 6 per reveal (==0 = reveal finished) |
| 80e7 | goalTileLatch | Latch set when the player reaches goal tile 0x27; reroutes state dispatch + enables the floor reveal |
| 80e8 | enemy1X | Base (offset 0, X) of enemy-1's 17-byte record |
| 80e9 | enemy1Sprite | Enemy-1 record byte1: sprite code + flipX/flipY orientation |
| 80ea | enemy1Attr | Enemy-1 record offset 2: attr/color (priority bit3 held clear while color-cycling) |
| 80eb | enemy1Y | Y coordinate (offset +3) of the enemy-1 17-byte record; published to sprite byte 3 with the flip bias. |
| 80f0 | enemy1Timer | Enemy-1 mover cadence/dwell countdown (record offset 8) |
| 80f5 | enemy1State | Enemy-1 mover signed state byte the mover sign-dispatches on (offset 13) |
| 80f6 | enemy1MovePeriod | Enemy-1 mover cadence reload period = 7 - (level&6) (periodic mod 8, not monotonic) |
| 80f8 | enemy1TargetCol | Enemy-1 mover target column (record offset 16) |
| 80f9 | enemy2X | Base (offset 0, X) of enemy-2's 17-byte record |
| 80fa | enemy2Sprite | Enemy-2 record offset 1 sprite tile/code byte |
| 80fb | enemy2Attr | Enemy-2 record offset 2 attr/color byte |
| 8101 | enemy2Timer | Enemy-2 mover cadence/dwell countdown (mirror of enemy1Timer) |
| 8106 | enemy2State | Enemy-2 mover signed state byte (mirror of enemy1State) |
| 8107 | enemy2MovePeriod | Enemy-2 mover cadence reload period (mirror of enemy1MovePeriod) |
| 8109 | enemy2TargetCol | Enemy-2 mover target column (seed 5) |
| 810a | enemy3X | Enemy-3 primary-half X (offset 0); a 2-sprite actor, also intro set-piece + escape rescue-ship (NOT a plain ship) |
| 810b | enemy3Tile | Enemy-3 primary-half sprite/tile field |
| 810c | enemy3Attr | Enemy-3 primary record byte+2 (color bits0-2 + priority bit3) |
| 810d | enemy3Y | Enemy-3 primary-half Y |
| 810e | enemy3StepX | Low byte of the actor's 16-bit step vector, added to enemy3X each cadence tick |
| 810f | enemy3StepY | High byte of the actor step vector, added to enemy3Y each cadence tick |
| 8112 | enemy3Timer | Enemy-3 cadence timer (record offset 8) |
| 8117 | enemy3State | Signed mover state byte (offset +13) of the enemy-3 primary record; dispatched on sign by the generic mover. |
| 8118 | enemy3MovePeriod | Cadence reload period (offset +14) of enemy-3 primary; level-scaled step speed reloaded into the mover timer. |
| 811a | enemy3TargetCol | Target tile column (offset +16) of enemy-3 primary; mover fast-exits/keys direction on it. |
| 811b | enemy3TwinX | Enemy-3 twin-half X, locked +16 to enemy3X |
| 811c | enemy3TwinTile | Enemy-3 twin-half sprite/tile field |
| 811d | enemy3TwinAttr | Enemy-3 twin record byte+2 (color + priority) |
| 811e | enemy3TwinY | Enemy-3 twin-half Y (record offset +3) |
| 811f | enemy3TwinStepX | Low byte of the enemy-3 twin per-step move vector (offset +4). |
| 8120 | enemy3TwinStepY | High byte of the enemy-3 twin per-step move vector (offset +5). |
| 8123 | enemy3TwinTimer | Enemy-3 twin cadence countdown (twin of enemy3Timer) |
| 8128 | enemy3TwinState | Signed mover state byte (offset +13) of the enemy-3 twin record. |
| 8129 | enemy3TwinMovePeriod | Cadence reload period (offset +14) of the enemy-3 twin record; level-scaled step speed. |
| 812b | enemy3TwinTargetCol | Target tile column (offset +16) of the enemy-3 twin record. |
| 812c | creditMirrorB | Third redundant copy of creditCount, watchdog-read |
| 812d | gameModeShadowB | Write-only copy of the game mode (1 or 2 players), stored alongside gameState and gameModeShadowA when a start is paid for; never read. |
| 8134 | savedCellPtr | 16-bit scratch holding a tilemap cell pointer (save/restore within the enemy neighbour-search) |
| 8200 | spriteStagingWipeBase | Base of the fixed 64-byte work-RAM block 0x8200-0x823f that clearSpriteStagingBuffer zeroes on every screen rebuild; its top half, from 0x8220, is the sprite-record staging area |
| 8220 | spriteStagingBase | Base of the 32-byte (8x4) sprite-record staging buffer the NMI copies to sprite RAM 0x9840 |
| 8222 | objectSpriteAttr | slot-0 sprite-staging attribute byte (spriteStagingBase+2) for the tracked/player object: palette bits0-2 + priority bit3, copied from playerSpriteAttr. |
| 8229 | hazardSpriteCode | slot-2 (dig/hazard) sprite-staging record byte +1: the sprite CODE selecting the drawn shape of the falling-hazard / dig object, copied from hazardState. |
| 822a | hazardSpriteAttr | slot-2 (dig/hazard) sprite-staging record byte +2: low 3 bits pick the palette (6=rock, 7=arrow), copied from hazardType. |
| 822c | chamberCreatureSprite | Base of sprite-staging slot 3 (4 bytes: X, frame, attr, Y) where the left-chamber creature is staged each frame. |
| 8230 | obj1SpriteX | object-1 sprite-staging record byte 0 (spriteStagingBase+16, slot 4): staged X, copied each frame from enemy1X by updateEnemy1, then LDIR'd to sprite RAM by the NMI. |
| 8231 | obj1SpriteCode | object-1 sprite-staging record byte 1 (slot 4 +1): sprite code + orientation, copied from enemy1Sprite by updateEnemy1. |
| 8238 | enemy3SpriteSlot | Sprite-staging slot 6 (base+24), the actor body's record |
| 823a | enemy3SpriteAttr | byte 2 (color+priority) of the enemy-3 actor's sprite-staging record (enemy3SpriteSlot 0x8238, slot 6), copied from enemy3Attr by stageActorSpriteRecords. |
| 823c | enemy3TwinSpriteSlot | Sprite-staging slot 7 (base+28), the twin's record |
| 823e | enemy3TwinSpriteAttr | byte 2 (color+priority) of the enemy-3 twin's sprite-staging record (enemy3TwinSpriteSlot 0x823c, slot 7), copied from enemy3TwinAttr; mirror of enemy3SpriteAttr. |
| 823f | enemy3TwinSpriteY | byte 3 (Y) of the enemy-3 twin's 4-byte sprite-staging record (enemy3TwinSpriteSlot 0x823c); last byte of the sprite-staging wipe block. |
| 8240 | spriteStagingEnd | Exclusive upper bound of the 64-byte block clearSpriteStagingBuffer zeroes (0x8200 + 0x40) |
| 8280 | scoreReadoutStrip | Base of a 32-cell work-RAM strip staging the on-screen score-readout column |
| 8282 | rightEdgeTileStrip | Base of the 28-byte work-RAM tile strip (0x8282-0x829d) that drawRightEdgeColumn copies up video column 31 (rows 2-29); from 0x8283 on it holds the three numeric-readout records |
| 8283 | scoreReadoutDest | Base of the first of three 9-byte on-screen numeric-readout display records (0x8283/0x828c/0x8295): a 3-byte header copied from a ROM template + 4 digit cells (at +3) + 2 blanks. |
| 828c | scoreReadoutDest2 | base of the second of three 9-byte on-screen numeric-readout display records (scoreReadoutDest + 9): 3 label tiles + 4 digit cells + 2 blanks. |
| 8295 | scoreReadoutDest3 | base of the third of three 9-byte numeric-readout display records (scoreReadoutDest + 18): 3 label tiles + 4 digit cells + 2 blanks; occupies 0x8295-0x829d. |
| 829d | rightEdgeTileStripEnd | last (highest-address) cell of the 28-byte right-edge tile strip (0x8282-0x829d) drawn by drawRightEdgeColumn; also the final trailing blank of scoreReadoutDest3. |
| 83ff | stackTop | Initial stack pointer, the middle of work RAM; every boot / state-entry routine re-seats SP here, discarding the caller's frame. |
| 87ff | workRamTopBoundary | highest byte of the 0x8000-0x87FF work-RAM window, directly below colour RAM (0x8800); unused boundary cell (no reads/writes). |
