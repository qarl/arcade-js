8000	Credit counter; banked from the coin lines (clamp 9), spent on start; the corruption-watchdog anchor
8001	0 attract / 1 one-player / 2 two-player / 3 credit-standby / 4 attract-demo
8002	Active player index (1 or 2); read on the P1/P2 handoff
8003	Coin switch (IN1 bit0) edge-detect accumulator; a completed pulse banks a credit
8004	1P-start switch (IN1 bit2) edge accumulator; a pulse pays a credit + starts a 1P game
8005	2P-start switch (IN1 bit1) edge accumulator; starts a 2P game
8007	/60 down-divider; on rollover reloads 60 and ticks playPhaseCounter
8009	Per-frame countdown decremented by the vblank NMI; armed + busy-waited to 0 by the frame-wait
800a	General loop down-counter (setup-repeat, screen-hold); also the board-complete bonus count 5/10/15
800d	16-bit LFSR PRNG state, low byte — also the returned random draw
800e	PRNG state high byte
8010	Board-startup ramp + master gate: enemies 1&2 run at >=8, enemy-3 + mountain erosion at >=0x0a
8011	Per-frame busy-wait length = loopDelayBase - level; wraps to a ~17x crawl at level 10
8015	Debounced IN1 (coin/start): stable value latched after two equal reads of 0xa800
8016	Previous IN1 sample, rolled each frame for the debounce compare
8018	Debounced IN0 (joystick + dig/fire); movement/action code reads this, not the raw port
8019	Previous IN0 sample, rolled for the debounce
801a	Player packed animation/command phase (wind-up countdown high bits, move command low bits)
801b	Attract-demo synthetic steering (one-hot 01/02/04/08); read in place of the stick at gameState >=3
801c	Redundant copy of creditCount, cross-checked by the corruption watchdog
801e	Sound-command ring WRITE/head index (mod 8)
801f	Sound-command ring READ/dequeue index (mod 8)
8020	Sound-command ring buffer base (8 slots); enqueue writes (code ors 0x80) at head
8028	Current player's level/round counter (inits 1, +1 per clear); every difficulty subsystem scales off it
802b	Active player's working lives; game-over gate is this reaching 0 (P1/P2 backups 802c/802d kept hex)
8031	Low packed-BCD byte of the active score (all score is displayed x100)
8034	High packed-BCD byte of the active score, paired with 8031
8037	Low byte of a 16-bit score value staged per high-score record for digit unpacking
8038	High byte of that staged 16-bit score value
8039	Base/top rank of the descending 3-entry high-score table (5-byte records: 3 initials + 16-bit value)
8048	Board/entry variant selector read at round setup and by the fill dispatch (role weakly pinned)
804b	High-score initials-entry down-counter (seeded 3, ->0 ends entry)
804c	DSW coin cost for coin line 2 (0 = free play)
804d	DSW coin cost for coin line 3
804e	DSW main-loop pacing base that mainLoopDelay derives from
804f	DSW-decoded base that seeds the mountain-erosion step timer (804f - 4*level)
8051	flipBit<<1 (= 0x02 when flipped): a +2 sprite-Y nudge, NOT the screen flip itself
8053	DSW starting lives ((dsw&0x40)?4:3); seeds menLeft
8055	Run length (cells) for the shared down-column tile/colour plotter
8057	Board/entry-select mode byte the multi-door entry family stows before the shared body
8058	Tile-cell COLUMN byte fed to the (row,col)->tilemap-offset calc
8059	Tile-cell ROW byte fed to the tilemap-offset calc
805a	16-bit tilemap offset 32*row+col; consumed to derive the colour/video write cursors
805c	Free-running 8->1 countdown pacing the jewel-glitter cell recolour
805e	16-bit colour-RAM write cursor (tilemap offset + 0x8800), walked down-column by the fillers
8065	16-bit VRAM cursor for mountain erosion (seed 0x9104, +0x20/step writing tile 0x31)
8067	Per-step erosion countdown, armed level-scaled (804f - 4*level, faster every level)
8068	Player Y (game-space work-Y); renders screen-HORIZONTAL under ROT270; drives the tilemap row
8069	Player facing + sprite-frame code (bit7 = horizontal mirror); selects the laser direction
806a	Player sprite attribute byte (palette bits0-2 + priority bit3)
806b	Player X (game-space work-X); renders screen-VERTICAL under ROT270; drives the tilemap column
806c	Player per-frame Y step, added to / subtracted from playerY
806d	Player per-frame X step, added to / subtracted from playerX
806e	16-bit pointer to the player's current video-RAM display cell
8071	Tilemap COLUMN cell under the player (from playerX>>3); low part of the 806e cell pointer
8073	Tilemap ROW cell under the player (from playerY); *0x20 major part of the 806e cell pointer
8076	Latch set by under-tile 0x26 — the prerequisite that unlocks the diamond pickup (NOT the 0x27 goal path)
8077	Sticky Pit-crossing flag set at goal tile 0x27; gates boarding the ship + disables the laser; awards no points
8078	Set nonzero on a diamond pickup; the top-rung completion gate reads it (byte also reused by dig/twin-actor — coupling unproven)
8079	Presence flag for the player object (0 none / 0xff present)
807b	End-of-board state when the mountain is gone: 0 idle / 1 escape (-> rescue ship -> level advance) / >=2 done
807c	Master board-transition countdown; on expiry vectors to lose-a-life OR advance-a-level
807d	Death-vs-advance selector read at transitionTimer expiry: 0 lose a life / 1 advance a level
807e	Flag set when a dug channel abuts the object's tile column on one side (left/right assignment rotation-ambiguous)
807f	Mirror seam flag for the opposite move arm
8080	Movement blocker: a falling rock/arrow overlapping the player sets it and freezes climbing (hazards block, don't kill)
8081	Crystals collected (tile 0x3a); award +1000 displayed; board-complete bonus threshold ==4 (4 per board)
8082	Diamonds collected (tiles 0x3b/3c/3d); award +2000 displayed; bonus threshold ==3 (3 per board)
8084	Sprite/orientation byte of whichever enemy is ldir'd into the shared work slot; enemy-catch sets 0x17
8089	16-bit tilemap cell pointer (base 0x9000) the enemy tile-probe helpers deref +-0x20/row
808b	Mover-record cadence/dwell countdown every mover routine drives (record offset 8)
808d	Sub-tile phase / probe-table row index derived from the enemy's pixel position
8090	Signed state byte of the enemy in the work slot; also the laser-kill death marker (parked 0xc0 -> respawn)
8091	Working-block mover cadence reload period
8092	Published travel-direction index (0/1/2/3) stamped by the four direction presets
8093	Working-block mover target column it steers toward
8094	playerY-paired position of the reaction/laser sprite entity (sprite record byte0); box-tested vs enemies
8095	Sprite/frame-code byte (byte1) of the reaction object's record
8096	Attribute/anim byte (byte2) of the reaction record
8097	playerX-paired position of the reaction/laser entity (sprite record byte3)
809a	16-bit tilemap cell the horizontal laser/terrain-scan walker samples (steps -0x20/frame)
809e	Sub-tile column phase selecting the ROM stop-tile slice for the laser/scroll
80a1	Laser-bolt state: 0 ready / +8 flying right / 0xf8 flying left / 1 spent (one bolt in flight)
80a2	Per-object reaction/animation selector: 0 idle, 1-4 a collision/dig/push reaction armed; also a busy-lock
80a4	Reaction step/animation countdown (reload from period 80a3); value 0x18 cues a sound
80a5	Saved current tile under the object
80a7	The object cell's table-resolved expected tile; cross-checked vs curTile to detect a change
80a8	Next-tile slot, pre-cleared before classify
80a9	X of the falling-hazard / dig-carve target cell (shared record; bbox-compared vs the player)
80aa	State/phase AND sprite SHAPE of the falling-hazard/dig object: 0x10 falling (down-arrow) / 0x30 resting / 0x09 done
80ab	Falling-hazard COLOUR (not glyph): 0x06 rock / 0x07 arrow — same shape, different palette; resting seed = 0x07
80ac	Y of the same hazard record; advances +1/frame while falling
80b1	Dig-carve object countdown/animation timer; shared — also the falling-hazard lifetime
80b6	Staged X coord (reactionObjX-4) promoted into hazardX at commit
80b9	Staged Y coord (playerX grid-snapped) promoted into hazardY at commit
80ba	16-bit copy of playerCellPtr saved at spawn, reloaded into the live carve cursor at commit
80bc	Staged dig timer (reactionPeriod<<1) promoted into digObjTimer at commit
80bd	Number of falling hazards currently live (0 = none); bounds the drop machinery
80bf	Staged classified dig-entity id, stamped into the tilemap cell before the carve cursor at commit
80c0	Sub-type of the committed dig entity (0 plain / 2 special: arm timer + patch neighbour tiles to 0xc1)
80c1	Arm/capture state of the carve object (0 idle / 1 armed / 2 latched); gates dispatch
80c3	Base of the 24-slot pending-spawn column queue (12 left paired to 12 right)
80db	Left-chamber creature X (byte0); horizontal bounce in [0x19,0x38) (velocity 80df)
80dc	Creature sprite frame toggled 0x38<->0x39 every 8 frames
80dd	Creature sprite byte2 attribute (color low bits + priority)
80de	Creature's own accelerating fall-Y (step 80e0), clamped 0x86 then RNG-reseeded (drops and resets; no separate shell)
80e3	Creature frame-clock down-counter mod 8; reloads 8 on wrap, toggles the frame
80e4	Level-derived reload period (7..3) for the Pit sliding-floor reveal gate
80e5	Per-column frame-gate down-counter; on wrap reveals one Pit floor column
80e6	Byte offset into tile-pattern table 0x3048, stepped back 6 per reveal (==0 = reveal finished)
80e7	Latch set when the player reaches goal tile 0x27; reroutes state dispatch + enables the floor reveal
80e8	Base (offset 0, X) of enemy-1's 17-byte record
80e9	Enemy-1 record byte1: sprite code + flipX/flipY orientation
80ea	Enemy-1 record offset 2: attr/color (priority bit3 held clear while color-cycling)
80f0	Enemy-1 mover cadence/dwell countdown (record offset 8)
80f5	Enemy-1 mover signed state byte the mover sign-dispatches on (offset 13)
80f6	Enemy-1 mover cadence reload period = 7 - (level&6) (periodic mod 8, not monotonic)
80f8	Enemy-1 mover target column (record offset 16)
80f9	Base (offset 0, X) of enemy-2's 17-byte record
80fa	Enemy-2 record offset 1 sprite tile/code byte
80fb	Enemy-2 record offset 2 attr/color byte
8101	Enemy-2 mover cadence/dwell countdown (mirror of enemy1Timer)
8106	Enemy-2 mover signed state byte (mirror of enemy1State)
8107	Enemy-2 mover cadence reload period (mirror of enemy1MovePeriod)
8109	Enemy-2 mover target column (seed 5)
810a	Enemy-3 primary-half X (offset 0); a 2-sprite actor, also intro set-piece + escape rescue-ship (NOT a plain ship)
810b	Enemy-3 primary-half sprite/tile field
810c	Enemy-3 primary record byte+2 (color bits0-2 + priority bit3)
810d	Enemy-3 primary-half Y
810e	Low byte of the actor's 16-bit step vector, added to enemy3X each cadence tick
810f	High byte of the actor step vector, added to enemy3Y each cadence tick
8112	Enemy-3 cadence timer (record offset 8)
811b	Enemy-3 twin-half X, locked +16 to enemy3X
811c	Enemy-3 twin-half sprite/tile field
811d	Enemy-3 twin record byte+2 (color + priority)
811e	Enemy-3 twin-half Y (record offset +3)
8123	Enemy-3 twin cadence countdown (twin of enemy3Timer)
812c	Third redundant copy of creditCount, watchdog-read
8134	16-bit scratch holding a tilemap cell pointer (save/restore within the enemy neighbour-search)
8220	Base of the 32-byte (8x4) sprite-record staging buffer the NMI copies to sprite RAM 0x9840
8238	Sprite-staging slot 6 (base+24), the actor body's record
823c	Sprite-staging slot 7 (base+28), the twin's record
8280	Base of a 32-cell work-RAM strip staging the on-screen score-readout column
8200	Base of the fixed 64-byte work-RAM block 0x8200-0x823f that clearSpriteStagingBuffer zeroes on every screen rebuild; its top half, from 0x8220, is the sprite-record staging area
8240	Exclusive upper bound of the 64-byte block clearSpriteStagingBuffer zeroes (0x8200 + 0x40)
8282	Base of the 28-byte work-RAM tile strip (0x8282-0x829d) that drawRightEdgeColumn copies up video column 31 (rows 2-29); from 0x8283 on it holds the three numeric-readout records
801d	Write-only copy of the game mode (1 or 2 players), stored alongside gameState and gameModeShadowB when a start is paid for; never read.
812d	Write-only copy of the game mode (1 or 2 players), stored alongside gameState and gameModeShadowA when a start is paid for; never read.
8029	Player 1's backup copy of the level field (offset 0 of the interleaved [working,P1,P2] per-player record based at level 0x8028).
83ff	Initial stack pointer, the middle of work RAM; every boot / state-entry routine re-seats SP here, discarding the caller's frame.
8006	Per-frame down-divider reloaded to 60 (twin of frameCounterPrescaler 0x8007); its once-per-second rollover decrements 0x800f.
8050	Write-only copy of the decoded cocktail flip-invert DIP bit (dsw&0x10); the flip decode keeps the bit in a register, not this cell.
822c	Base of sprite-staging slot 3 (4 bytes: X, frame, attr, Y) where the left-chamber creature is staged each frame.
8060	16-bit video-RAM write cursor (tilemap offset + 0x9000), the pair of colourRamCursor; staged by deriveTileWriteCursors and walked down-column by copyTileColumn/copyCappedTileColumn.
8085	Sprite attribute/color byte (offset 2) of the enemy work-slot record; color-cycled by advanceDormantMover (v+1 & 0xf7, holding priority bit3 clear), then copied back to the live enemy's attribute.
80e0	Accelerating vertical fall step/velocity for chamberCreatureFallY (0x80de); pre-incremented each frame (start 0xfc = -4, so it rises then accelerates down), reset when the creature re-drops.
80e1	16-bit scratch holding the source pointer into tile-pattern table 0x3048 for the Pit floor-reveal / chamber pattern copy; stored then reloaded into IX.
823a	byte 2 (color+priority) of the enemy-3 actor's sprite-staging record (enemy3SpriteSlot 0x8238, slot 6), copied from enemy3Attr by stageActorSpriteRecords.
823e	byte 2 (color+priority) of the enemy-3 twin's sprite-staging record (enemy3TwinSpriteSlot 0x823c, slot 7), copied from enemy3TwinAttr; mirror of enemy3SpriteAttr.
823f	byte 3 (Y) of the enemy-3 twin's 4-byte sprite-staging record (enemy3TwinSpriteSlot 0x823c); last byte of the sprite-staging wipe block.
