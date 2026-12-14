![Pooyan](pooyan.jpg)

# RAM Usage

Work RAM lives at `0x8800`–`0x8FFF`. Each name below describes the cell by its role in
the running game; the hex address is the stable identity. Cells that share a byte, or
whose role is only partly pinned, carry a terse caveat.

>>> memory

| Address | Name | Description |
| --- | --- | --- |
| 8800 | bonusAwardDsw | DSW1 bit3 (complemented, boot-only): selects bonus/extra-life award schedule -- queue reload 5/3, BCD step 8/7 |
| 8802 | creditCount | BCD credit counter (max 0x63): coin +1, 1P start consumes 1, 2P start consumes 2; drawn as 2 HUD digits |
| 8805 | mainGameState | top-level NMI state selector dispatched via table 0x06f0 (072d/0899/0c4e/159b/0e53): attract/intro/play |
| 8806 | gameActiveFlag | in-play gate: set 1 at start-of-life, cleared 0 at game-over; gameplay handlers ret early when 0 |
| 8807 | livesDsw | cabinet lives-count byte (from the lives DSW), seeded into both players' lives at board reset |
| 8808 | phaseTimer | per-frame phase countdown decremented by state handlers, reloaded (e.g. 0x60) to time phase transitions |
| 8809 | fillRowCounter | down-counter (seeded 0x20) for the row-by-row VRAM tile fill; zero ends the fill and advances state |
| 880a | playStateIndex | in-play sub-state index (&0x1f) dispatched via table 0x15a8; stepped through round/intro phases |
| 880b | tileFillPtr | 16-bit VRAM write cursor for the row-by-row tile fill, advanced +0x20 per row (paired with 0x8809) |
| 880d | activePlayer | active-player select; bit0=0 -> P1 banks (score 0x88a2/counter 0x88a4), 1 -> P2 (0x88a5/0x88a7) |
| 880e | twoPlayerFlag | nonzero for a 2-player game; gates per-player bank selection (with 0x880d) and the 2P start event |
| 880f | cabinetModeFlag | cabinet/cocktail flag (DSW1 bit2 complemented, boot-decoded); read by round-init (initRoundArenaAndRestorePlayerBank) as a boolean to gate cocktail/flip handling |
| 8810 | inputPort0 | inverted IN0 sample (head of 0x8810-0x8812 edge-detect ring): coin bit0, 1P-start bit3, 2P-start bit4 |
| 8811 | inputPort1 | inverted active-high sample of IN1 (P1 controls); cell 2 of the 0x8810 input edge-detect ring, sampled each vblank NMI by runVblankNmiService |
| 8812 | inputPort2 | inverted sample of IN2 (P2 controls); cell 3 (tail) of the 0x8810 input edge-detect ring, sampled each vblank NMI by runVblankNmiService |
| 881e | tamperFreezeFlag | anti-tamper miss tally bumped by ROM/signature checksum guards; nonzero freezes spawns, aborts actor updates, skips HUD setup |
| 881f | flipScreenFlag | screen orientation flag copied to flipscreen latch 0xa187 b7 each NMI; 1=normal (upright), gates the vertical-mirror pass |
| 8820 | difficultyDsw | 3-bit difficulty (DSW1 bits4-6, complemented, boot-only); scales enemy spawn schedules and tier/threshold tables |
| 8821 | demoSoundsDsw | DSW1 bit7 complemented (boot-only; decoded in runSelfTestAndInitMachineState): demo/attract sounds enable; bit0 gates queued sound dispatch when the game is idle |
| 8824 | coin1PulseCount | coin-counter 1 queued-pulse count |
| 8825 | coin1PulsePhase | coin-counter 1 pulse phase timer (seeded 0x30, drop point 0x18) |
| 8826 | coin2PulseCount | coin-counter 2 queued-pulse count: bumped by the per-frame coin step at 0x5a1f and drained one per completed strobe by the coin-2 pulse generator; twin of coin1PulseCount (0x8824) |
| 8827 | coin2PulsePhase | coin-counter 2 pulse phase timer (seeded 0x30, drop point 0x18) |
| 8829 | dripRingA | drip ring a (0x8829) |
| 882a | dripRingC | variant-C drip debounce ring: one input bit rotated in per frame, acted on at 3-bit phase 1 (sibling of dripRingA=0x8829) |
| 882b | scoreDripAccum | Score-drip accumulator: the coin-1 drip step (accrueCreditFromCoin1Pulse) steps it +0x10 with a carry into coinageConfig, and the play-state actor handler (advancePlayStateToPhase7OnActorDelay) stamps 0x07 into it; the ROM-checksum writer at $585B also sets it to 1 |
| 882c | coinageConfig | coin-slot coinage nibble from DSW0 low nibble via table 0x0053; 0x0f = free play; read by credit logic |
| 882d | dripRingB | cadence ring for the per-frame step at 0x5a1f: rotated left each frame injecting an input-port bit; low 3 bits == 1 triggers the step |
| 882e | dripCoordB | first byte of the 0x5a1f step's pair (0x882e/0x882f; neighbor coinageConfigSlot2): advanced +0x10 per step, wrapped against the second byte |
| 882f | coinageConfigSlot2 | coin-slot-2 coinage nibble, from the DSW0 high nibble via the coinage table; 0x0f = free play; read by serviceCoinCreditAndCountersUnlessFreePlay (sibling of coinageConfig 0x882c) |
| 883f | workerControlByte | per-frame worker control byte (one below spriteDisplayList): low nibble != 0 gates the program-signature check, bit 4 gates the final scroll-column blank |
| 8840 | spriteDisplayList | Base of the 24-entry x4 sprite display list; byte0 is the first sprite's Y, rebuilt each frame, swept for collisions |
| 8842 | playerXCoord | Launcher/player position coordinate; shifted >>3 (rrca x3 & 0x1f) with the flip-screen flag to derive the target column used to align an enemy shot. |
| 8848 | spriteActorRecordSlots | Stride-4 actor-record slots inside the sprite display list, swept B=2 by the display/DMA drivers (gated on 0x8907 bit0) |
| 8850 | enemyScanBoxTable | enemy scan box table (0x8850) |
| 8852 | spriteScanYslots | stride-4 sprite y-coordinate slots (6 scanned) tested for the closest in-band aim target vs the player's y (spriteDisplayList+2) |
| 8868 | spriteScanActorSlots | stride-4 actor coordinate slots (base IX, 5 scanned) swept by the object-record proximity scan; +0 (x)/+2 (y) is the moving actor tested against each object record |
| 887c | spriteTargetSlots | Stride-4 target/collision slots in the sprite list, scanned as proximity targets vs 0x8be8 records (player-2 set in 2P split) |
| 8888 | formationCoordSlots | formation coord slots (0x8888) |
| 888c | spriteTargetSlotsP1 | player-1 stride-4 target/collision coordinate slots scanned vs the 0x8c48 records (counterpart of 0x887c/spriteTargetSlots; selected when playModeLatch==0) |
| 889c | proximitySourceObject | fixed source object record scanned for proximity by scanProximityTargetPairsAgainstSource (screen X at +0, Y at +2); sits inside the sprite display list |
| 88a0 | displayCmdRingWritePtr | low-byte write pointer into the display-command ring (page 0x88), advanced by two per enqueue and clamped up to 0xc0 |
| 88a1 | displayCmdRingReadPtr | read/dispatch cursor into the display-command ring (walks 0xc0..0xff, indexes page 0x88); read+advanced by $020F / mainLoopStep (paired with write ptr 0x88a0) |
| 88a2 | p1ScoreBcd | player-1 live 3-byte BCD score buffer (0x88a2..0x88a4) |
| 88a5 | p2ScoreBcd | player-2 live 3-byte BCD score buffer (0x88a5..0x88a7) |
| 88a8 | highScoreBcd | LSB of the 3-byte BCD high-score counter (0x88a8..0x88aa, MSB at 0x88aa) |
| 88aa | highScoreBcdHi | MSB of the 3-byte BCD high score (88a8-88aa), 0x01 from power-on for the default high score of 10000; a new score is compared MSB-first here and copied down if higher |
| 88ab | perFrameScoreIncrement | 3-byte BCD per-frame score increment added to the active player's score when the award index is 0 |
| 88b7 | subphaseTick | period-0x1c frame tick; on wrap advances the 0x8920 display sub-phase one-shot |
| 88b8 | displayListDstPtrAlt | alternate destination pointer for the display-list interpreter (used when formationSlotTable != 0), paired with 0x88ba |
| 88ba | displayListSrcPtrAlt | alternate source/layout read pointer for the display-list interpreter (used when formationSlotTable != 0), paired with 0x88b8 |
| 88bc | statusRenderPhase | status render phase (0x88bc) |
| 88bd | statusRenderRing | status render ring (0x88bd) |
| 88be | tileAnimCursor | 16-bit cursor into video RAM (0x84xx tilemap) marching a tile strip forward on odd frames / back on even, cycling tile codes 0x10/0x34/0x37 to animate on screen (0x34/0x37 gate the step) |
| 88c0 | displayCmdRingBuffer | base of the display-command ring buffer (0x88c0-0x88ff, 32 two-byte slots); boot fills 0xff (empty); read via computed page-0x88 addressing by the main loop |
| 8900 | speedIndex | Enemy speed/difficulty index, read clamped <8 to index velocity tables (negated per 0x8907 bit0); escalates with wave/round |
| 8901 | stageCountdown | counts down from 0x20 over a stage; near 0 gates actor AI; init value selects the stage label |
| 8902 | spawnPhaseCounter | Per-round phase/step counter (cycles to 7) selecting spawn/fire mode branches; snapshotted into 0x8d43/0x8934 |
| 8903 | waveArrivalCounter | Per-stage counter bumped on enemy arrival (capped from 9 to 8); bounds the rope-segment count (ropeSegmentCount at 8931 stays at most this minus 2), and its parity picks the spawn variant |
| 8904 | roundInProgress | In-progress flag for the active round; set to 1 at level start, keys render/state decision trees |
| 8907 | roundCounter | Round counter; +1 BCD-rendered as the HUD round number; bit0 selects stage-type/facing variant, low bits index difficulty tables |
| 8908 | gaugePhaseCounter | Phase counter drained once per phase and drawn as a 5-cell vertical HUD gauge; on reaching 0 it ends the phase and clears the rope |
| 8909 | awardQueue | pending bonus-award queue value (BCD threshold): 0 reloads the slot (5/3 per bonusAwardDsw), else gated vs the active player's score MSB then BCD-stepped (8/7) |
| 8920 | formationSlotTable | Display sub-phase one-shot (byte 0, fired when 88b7 wraps at 0x1c); byte 0 is also the base of the 4-slot enemy-formation pointer table (stride 2), a role only partly pinned |
| 8921 | selftestDispatchState | attract/self-test state selector (masked &3) dispatched by dispatchSelfTestState to handlers 0x744e/0x7517/0x755d; runDisplayListAndAdvanceToGameplay is state 1 and advances it to state 2 |
| 8922 | wolfLaunchVariantIndex | cursor into the wolf launch-variant table (0x8922) |
| 8928 | frameTimerBlockBase | base of the 9-byte per-frame timer/flag block (0x8928..0x8930) cleared at screen re-init (byte before sharedFrameDelayTimer=0x8929) |
| 8929 | sharedFrameDelayTimer | shared per-frame delay/timer counter; decremented while nonzero to gate several object-update sweeps (ascendEnemyActorAndLinkedSlotOnTimer/6905/756d/6523), reseeded by their handlers |
| 892a | blinkCountdown | blink-timer countdown (reload 0x16); decremented per tick, on 0 toggles the phase |
| 892b | blinkPhase | Blink phase byte: toggled when blinkCountdown (892a) expires, its parity selecting the tile pair; the object-animation path also seeds it to 0x08 and counts it down, so the cell is shared |
| 892c | animPhaseToggle892c | toggle byte incremented when the flip countdown (0x892f) expires; bit0 selects the grow (even) vs shrink (odd) animation half and the render tile-source row |
| 892d | waveNumber | wave/stage progression index (0..8): incremented per wave (launchWolfIntoSlot/756d), gated at >=8 = all-waves-done (spawnPairedEnemyOnDelaySweep), indexes the wave-param table; runObjectsElseVerifyTilemapChecksum arms its tilemap integrity check at ==2. |
| 892e | sharedPhaseCountdown | shared per-frame phase/animation countdown reloaded to 0x12 (also used by spawnEnemyTargetOrAnimateLaunchFlipTile/dispatchEnemyActorAnimTickState) |
| 892f | launchFlipCountdown | Shared frame countdown: seeded to 8 by the launch handler at $27C8, reloaded to 0x10 and decremented by spawnEnemyTargetOrAnimateLaunchFlipTile; each time it reaches 0 the 892e byte is incremented. The eagle path writes it too |
| 8930 | sharedPhaseGate | boolean gate flag enabling the shared actor phase countdown (written by animateActorGroupGrowShrink) |
| 8931 | ropeSegmentCount | Count of extended rope segments; stepped up to 0x8903-2; drives per-segment retract anim and the attribute byte |
| 8932 | markerLayoutPtr | work-RAM word holding the saved round-marker layout pointer |
| 8934 | ropeDrawCount | rope/lift segment draw count (snapshot of 0x8902 phase, reseeds to 4 at 7); sets rope sprite rows |
| 8940 | player0StateBank | Base of player-0's 0x3f-byte saved actor/state block, swapped with live page 0x8900; byte0=sprite colour |
| 8948 | player0Lives | Player-0 remaining lives, seeded from lives DSW 0x8807; decrements on death, gates player-switch/game-over |
| 8980 | player1StateBank | Base of player-1's 0x3f-byte saved actor/state block, swapped with live page 0x8900; byte0=sprite colour |
| 8988 | player1Lives | Player-1 remaining lives, seeded from lives DSW 0x8807; gates player-switch and an integrity check (>=4) |
| 89c0 | panelDigitSourceTable | work-RAM source table (ten 3-byte rows) rendered as packed-BCD digit pairs into the digit panel |
| 89e0 | highScoreTimeTable | top of the per-entry play-time side table (3-byte stride) shifted alongside the high-score table on insert; the new entry's two play-timer BCD bytes are stored into the opened slot |
| 89e1 | playTimerGateP1 | gate byte for the player-0/1 BCD play-timer; nonzero suppresses the per-frame tick |
| 89e2 | playTimerGateP2 | gate byte for the player-1/2 BCD play-timer; nonzero suppresses the tick |
| 89e5 | boardClearFlag | When set, freezes per-frame object updates and diverts handlers to the board-clear/level-intro path |
| 89e7 | integrityFlagScanBase | base of a 7-byte flag block scanned after the timer render; the first nonzero flag diverts to the tail integrity checksum |
| 89e8 | tamperStrikesSlotsweep | anti-tamper strike counter bumped when the slot-sweep code-block checksum misses its sentinel; also read by the eagle-spawn handler |
| 89e9 | tamperStrikesObjmove | anti-tamper strike counter (integrity flag block +2) (0x89e9) |
| 89ea | creditTamperCounter | RAM counter incremented when the credit-consume integrity checksum folds nonzero |
| 89eb | tamperStrikesCatch | tamper strikes catch (0x89eb) |
| 89ed | tamperStrikesState0 | anti-tamper strike counter (last slot of the 7-flag integrity table at integrityFlagScanBase=0x89e7) bumped when the state-0 code-window checksum misses its 0x55 running-sum sentinel |
| 89ef | tamperStrikesRom | anti-tamper strike counter bumped when the 0x64be ROM checksum misses its sentinel |
| 89f0 | displayMsgBuf | Base of a 7-cell tile message buffer; ROM strings copied in, pattern-matched for completion, then cleared |
| 89fb | tamperObjectFreezeFlag | anti-tamper flag (set by the resetToAttractScreenStart guard, cleared at reset by resetBoardRamAndReseedSpawnCounters); ORed with boardClearFlag to freeze the per-frame object update |
| 89fc | highScoreInsertRank | high-score insert rank+1: set to the winning rank plus one when a new score is inserted |
| 89fd | wipeColumnVramPtr | 16-bit tilemap pointer for the column wipe, built from wipeColumnVramBase; the fill in dispatchRoundEndElseWipeColumn walks it stride +0x20 for 0x1c cells |
| 89ff | wipeColumnFillTile | fill tile value for the column wipe; seeded to 0x07 here, incremented each pass in dispatchRoundEndElseWipeColumn and clamped 0x10->0x06 |
| 8a00 | highScoreTable | Base of the sorted 10-entry x 3-byte BCD high-score table; insert-sorted on game over, rendered on HUD |
| 8a30 | playTimerBcdP1 | player-0/1 BCD play-timer bank: base byte = per-frame sub-counter (rolls at 0x3b/0x3c), +1/+2 = BCD seconds/minutes digits |
| 8a33 | playTimerBcdP2 | player-1/2 BCD play-timer bank (frame sub-counter + BCD seconds/minutes) |
| 8a38 | tamperStrikesSig | anti-tamper strike counter bumped when the 0x5328/0x557f signature checksums miss their sentinel |
| 8a39 | tamperStrikesState10 | ($3FE9 state-10 integrity guard bumps it on a checksum bit-pattern failure; adjacent tamperStrikesSig) anti-tamper strike counter for the state-10 ROM checksum |
| 8a3a | tamperStrikesObjsig | anti-tamper strike counter (object signature), sibling of tamper_strikes_sig (0x8a3a) |
| 8a3c | tamperStrikesHudGuard | anti-tamper strike counter bumped when the credit-draw checksum tripwire misses its 0x8c sentinel |
| 8a40 | soundRingWritePtr | sound-command ring buffer write/tail pointer (0x43..0x5e, wraps); enqueueSoundCommandRing stores into the slot it points at |
| 8a41 | soundRingReadPtr | sound-command ring buffer read/head index (0x43..0x5e, wraps); the slot it points at is consumed then freed |
| 8a43 | soundRingBuffer | Base of the sound-command ring buffer (slots 8a43-8a5e), filled with 0xff (empty) at boot; enqueueSoundCommandRing writes into it |
| 8a5f | frameCounter | Free-running counter decremented every vblank NMI; low bits phase animation, zero-crossing gates integrity checks |
| 8a80 | actorTable | Base of the 0x18-stride actor record array (zero-filled at board init); slot 0 is the player/lead actor |
| 8a82 | leadActorState | Lead-actor (slot 0) state/phase index driving the 6-way dispatch table; also gates spawn/formation at >=3 |
| 8a84 | playerY | Player-actor (slot 0) vertical position; sprite Ys derived from it, enemy AI targets it to arm dives |
| 8a87 | playerAimFlags | Player-actor state byte: low bits = joystick input, bits 2/3 = aim above/on-target/below indicator |
| 8a91 | leadActorFrameDelay | lead actor record frame-delay byte (actor_table+0x11) (0x8a91) |
| 8a98 | actorTableSlot1 | second 0x18-stride actor record slot (actorTable + 0x18); beginLeadActorLiftOnClear snapshots the lead record here |
| 8ab4 | arrowY | actor-record Y of the arrow/launch object (slot 2, ix+4); launch state machine gates on it (>=0x3c here, >=0x34 in state 1) |
| 8ae0 | enemyActorTable | enemy actor record sub-array (stride 0x18) at +0x60 in the 0x8a80 arena; byte0 = record-active |
| 8afa | enemyRecDispatchGate | gate byte: when zero, dispatchSpecialObjectRecordState skips the 0x8b28 enemy-record state dispatch |
| 8b70 | spriteObjectTable | Base of the secondary 5-slot object/sprite record pool (stride 0x18); slot free when byte0/1 bit0 clear |
| 8ba0 | objectStateRecordBase | base of the 6-slot per-frame object-state record array (stride 0x18, spans into projectileTable at 0x8be8) swept by dispatchAllObjectStates via dispatchActiveObjectState |
| 8be8 | projectileTable | Base of the 3-slot projectile/object record table (stride 0x18); launch marks byte0=1 active |
| 8bea | projectileSlotState | state byte (+2) of each of the 3 projectile-table slots (0x8be8, stride 0x18); drivePhase1RecordsThenCheckCompletion gates phase-1 completion on all three being idle (also coincides with the +2 state bytes of enemy-actor records 11/12/13 at 0x8ae0) |
| 8c00 | hunterCounterPage | base page of the per-slot hunter-return paced counters; a slot's counter cell is this \| ((field-0 + 5) & 0xff) |
| 8c30 | formationTable | Base of the 4-slot formation object table (stride 0x18); one-shot spawn/init, swept per-record |
| 8c48 | spawnObjectTable | Base of the 3-slot spawned-object table (stride 0x18) hit-tested vs shots; free slot seeded with state 0x07 |
| 8c60 | formationSpawnTable | base of the formation spawn record table scanned by scanFormationSlotsAndLaunchFree/launchFormationObjectIntoFreeSlot (records 0x18 bytes apart, descending) |
| 8c78 | hunterTableBase | Base of the 6-slot hunter record table (stride 0x18, scanned downward), seeded by launch state 2; the eagle path seeds it too, so the table is shared |
| 8c90 | enemyTargetRec0 | Slot 0 (I=0) of the 2-entry I-parity enemy/target actor-record pair; byte0 low bits = presence/state |
| 8c94 | eagleYCoord | Y coordinate in the shared hunter/eagle actor table: seeded at launch, stepped by the target-actor state machine and moved by the velocity integrator; >>3 +4 is its grid row, matched within a 5-row window of the record's target row (ix+4) |
| 8c96 | eagleXCoord | X coordinate in the shared hunter/eagle actor table: seeded at launch, stepped down 4 per frame during the launch phase and moved by the velocity integrator; >>3 is its grid column, matched against the record's target column (ix+6) or one less |
| 8ca8 | enemyTargetRec1 | Slot 1 (I!=0) of the 2-entry I-parity enemy/target actor-record pair (0x8c90+0x18); byte0 low bits = presence/state |
| 8d01 | formationSpawnIndex | index into the formation param tables (0x8d01) |
| 8d04 | spawnCountdownA | per-type spawn countdown, reloaded from the spawn reload table on zero (0x8d04) |
| 8d05 | spawnIntervalCountdown | per-type spawn countdown (scheduler b), reloaded from the interval table at zero (0x8d05) |
| 8d06 | spawnReloadTimer | frame-timer gated spawner countdown, reloaded from the table on expiry (0x8d06) |
| 8d07 | enemySpawnTimer | Spawn-cadence countdown; decremented each tick, at 0 gates the 0x8ae0 spawn sweep then reseeded |
| 8d11 | formationStateRow2 | second 6-byte formation state row blanked at entry (0x8d11) |
| 8d12 | spawnTypeCursor | spawn type cursor (0x8d12) |
| 8d13 | spawnSequenceIndex8d13 | rotating spawn-sequence cursor (scheduler B) (0x8d13) |
| 8d14 | spawnSequenceIndex8d14 | rotating spawn cursor (frame-timer spawner) (0x8d14) |
| 8d19 | flashCellBase | base of the collision-flash cell pair (interrupt-register parity selects base or +1, i.e. 0x8d19/0x8d1a); set to 1 on a proximity hit |
| 8d1b | objHitFlagI0 | Hit flag for the I=0 slot (pairs 0x8c90): set 1 on a collision; advanceTargetActorState clears it and tears the struck object down |
| 8d1c | objHitFlagI1 | Hit flag for the I!=0 slot (pairs 0x8ca8, partner of 0x8d1b): set 1 on a collision, cleared on teardown by advanceTargetActorState |
| 8d1d | soundIdLatch8d1d | work-ram landing sound-id latch = (ix+0x17)+1 (0x8d1d) |
| 8d20 | soundRingPendingByte | byte pending append into the page-0x8a00 text ring (stashed across the append gate) |
| 8d21 | waveEventLatch | One-shot latch set when the 0x8d22 periodic-event timer expires (fires queueSirenSoundRun); cleared on wave teardown |
| 8d22 | periodicEventTimer | periodic-event countdown; on expiry reloads (0x20), sets the wave-event latch and fires the siren-tile run (per the existing wave-event-latch note) |
| 8d30 | formationSpawnTimer | Formation-spawn countdown (seeded from level 0x8903); returns while nonzero, at 0 runs the 0x8c60 spawn loop |
| 8d32 | grabActiveFlag | Rope-grab in-progress latch; set 1 when a grab fires, gates/aborts spawn & event routines while nonzero |
| 8d40 | activeEnemyCount | Active enemy count: incremented on spawn and decremented on despawn, gated against the threshold at 8901 and a cap of 6; its low 2 bits are an animation phase |
| 8d41 | animFrameCounter | Global animation frame counter: reseeded to 0x0a, bumped (skipping 0) as a sprite id, and used as an index into tile columns via &7 or &0x0f |
| 8d42 | spawnCounter | spawn counter (0x8d42) |
| 8d43 | spawnPhaseSnapshot | work-RAM snapshot of the spawn-phase counter (written alongside ropeDrawCount) |
| 8d44 | activeObjectType | Latched type byte of the active hit record (0x8c90/0x8ca8, I-parity); type 0 skips, ==3 selects the main hit path |
| 8d46 | eagleStepCounter | eagle step counter (0x8d46) |
| 8d47 | eagleStageTimers | eagle stage timers (0x8d47) |
| 8d4a | spawnActiveFlag | spawn active flag (0x8d4a) |
| 8d4a | specialActorActiveFlag | special actor active flag (0x8d4a) |
| 8d4b | turnColumnLimit | Tile-column threshold at which a moving object starts its turn animation; anim-arm routines set it to 0 or 0xff |
| 8d4c | eagleTargetColumnBias | eagle target column bias (0x8d4c) |
| 8d4c | spawnColumnBias | spawn column bias (0x8d4c) |
| 8d52 | aimIndicatorMode | aim-indicator mode/direction latch: 0 triggers a redraw pass, 1 selects the above bit and 2 the below bit of playerAimFlags; set to 1/2 on a timed proximity hit and read by the indicator stepper (driveAimIndicatorHitTimerElseRescan) |
| 8d53 | aimIndicatorTimer | aim-indicator countdown reloaded to 0x18 on a timed proximity hit; decremented by the indicator stepper (driveAimIndicatorHitTimerElseRescan), and on reaching 0 it clears aimIndicatorMode |
| 8d54 | proximityHitFlag | proximity-hit/target-acquired flag: set 1 on a target-in-band hit, cleared 0 by this scan when no record hits (gates the aim-acquisition updater acquireTargetLockAndSetAimIndicator, which bails when nonzero) |
| 8d55 | periodicModeLatch | busy/mode latch for the periodic siren driver: nonzero disables the whole routine; the >5 spawn-phase value is latched here |
| 8d56 | levelTagDoneLatch | once-per-level done latch (0x8d56) |
| 8d57 | spawnRingCounter | spawn ring counter: read+incremented per object-arm by the object cluster's state-0 handler (0x771d); cleared to 0 by the state-1 animation-tick handler on the phase-transition reseed |
| 8d58 | objectDrawnFlag | per-object "drawn" flag: set to 1 once an object is drawn (object cluster's state-2 handler 0x7790); the state-2 animation tick holds while it is set |
| 8d59 | spawnLatch | one-shot spawn latch for the 0x8c30 formation record; set 1 when spawned, gates re-spawn |
| 8d5a | spawnSweepCountdown | spawn sweep countdown paired with the sweep trigger (0x8d5a) |
| 8d5b | spawnSweepTrigger | spawn sweep trigger (also cleared during object-slot init) (0x8d5b) |
| 8d5c | spawnSpeedIndex | spawn speed index = (roundCounter>>1)+1 clamped to 6; indexes spawnSpeedTable |
| 8d5d | spawnSpeedValue | spawn speed value looked up from spawnSpeedTable via spawnSpeedIndex |
| 8d5e | pendingObjectCountdown | countdown gating the deferred-object promotion: 0 idles, >1 decrements, ==1 fires; reseeded to 0xff on fire |
| 8d5f | pendingObjectState | deferred-object promotion busy/state latch; must be 0 to run, armed to 0x11 (matching the play-state) on fire |
| 8d65 | activeEnemyTargetPairPtr | active enemy target pair ptr (0x8d65) |
| 8d65 | struckTargetLatch | struck target latch (0x8d65) |
| 8d68 | sirenEnableGate | warning-siren enable gate: tickIdleSirenAndTogglePhase ticks only while nonzero |
| 8d69 | sirenPhaseByte | warning-siren phase byte; bit0 selects the phase-A/B command, reset to 1/0 on toggle |
| 8d6a | sirenFrameCountdown | warning-siren frame countdown (reload 0x18); on expiry toggles the phase |
| 8d6b | actorDelayCounter | actor delay counter (0x8d6b) |
| 8d6b | spawnStepTimer | spawn step timer (0x8d6b) |
| 8d6c | spawnAttrIndex | spawn attr index (0x8d6c) |
| 8d6d | scriptAdvanceGuard | Threshold the phase counter (0x8901) must reach before the attract/board script advances; latched to it, nonzero=busy |
| 8d6e | slotSweepLatch | once-only latch for the gated slot-sweep checksum guard; 0 = pending, set to the free-slot count once the sweep runs |
| 8d6f | altTargetTablePtr | alt target table ptr (0x8d6f) |
| 8d71 | scriptDataPtr | 16-bit live-script pointer seeded from the script data table (0x8d71) |
| 8d73 | scriptDelayTimer | script delay countdown seeded by the script seeder, ticked/reseeded (0x8d73) |
| 8d74 | scriptValueByte | matched script-row value byte, indexes the script flag table (0x8d74) |
| 8d75 | laneSpawnCountdown | counts down (from the 0x8d79 lane count) while a lane-spawn sequence runs; suppresses enemy fire; cleared at wave end |
| 8d79 | activeLaneCount | Count of activated lane actors: inc on activate (activateLaneActorSlot), dec on slot init (spawnObjectIntoFreeSlot); ==0 selects primary target table |
| 8d7a | launchArmLatchSeed | value copied into the launch-arm latch (0x8f20) when nonzero; producer not in the decompiled set |
| 8d7b | slotSpawnIndex | Per-slot spawn tally bumped each actor-slot init; indexes the alternate target-column/anim source (with 0x8d6f); cleared on script re-arm |
| 8d7d | waveProgressCounter | Arrival/progress counter bumped on each object arrival; ramps enemy fire aggressiveness and gates late-wave phases |
| 8d7e | laneResetLatch | one-shot guard for the state-0 lane reset: nonzero blocks re-running the reset; re-armed to 2 by the reset itself and cleared elsewhere (armEnemySpawnScript) |
| 8d80 | promotedObjectList | base of the promoted-object list built on fire (3 bytes/entry: record pointer low/high + the saved (rec+6) field) |
| 8df8 | hiscoreTableCorruptFlag | ($0644 sets 1 on a bad header or wrong checksum) work-RAM high-score-table corruption flag |
| 8df9 | tamperStrikesTerminator | anti-tamper strike counter bumped by the terminator match-scan guard (verifyTerminatorTableOrCountTamper); nonzero diverts handlers to the board/reset path |
| 8dfd | writeAnimRecordAnchor | write-anim record-array base-minus-one anchor: only loaded as an immediate (ld ix,0x8dfd @0x7ec6) to compute the record pointer (animWorkBlockPtr 0x8e1f) = 0x8dfd + 3*(highScoreInsertRank 0x89fc); dispatchWriteAnimStateAndPollStart dispatches the seeder only when 0x89fc != 0 (rank >= 1), so the pointer is always >= 0x8e00 and 0x8dfd itself is never read/written as a cell by role code (only the boot RAM-clear pc 0x0111 touches it) |
| 8e00 | panelTileSource | ($0460 paints panelVramDest from here) 30-byte status-panel tile source table (10 rows x 3 cells), work RAM |
| 8e1f | animWorkBlockPtr | 16-bit anim work-block pointer: seedWriteAnimWorkBlock seeds it and appendWriteAnimBlockRowOnPhase/floodWriteAnimCellsAndLatchPhase append the growing block through it (the 2P start-of-life 12-byte clear at this base is a generic fill, not its role) |
| 8e23 | writeAnimTileIndex | write-anim animation tile index; stepped up/down between 0x10 and 0x2c and stamped into the growing block (advanceWriteAnimTileIndexOnCountdown/appendWriteAnimBlockRowOnPhase) |
| 8e24 | writeAnimStepDelay | write-anim per-step delay sub-timer (reload 0x0c); decremented each frame, gates when the tile index steps (advanceWriteAnimTileIndexOnCountdown) |
| 8e25 | writeAnimRowCount | write-anim row/pass count (seed 3); decremented per appended row, at 0 the anim hands off to its tail (appendWriteAnimBlockRowOnPhase/floodWriteAnimCellsAndLatchPhase) |
| 8e26 | writeAnimHandlerSelect | write-anim state selector (0/1/2) picking one of the three write-anim handlers (seedWriteAnimWorkBlock/advanceWriteAnimTileIndexOnCountdown/appendWriteAnimBlockRowOnPhase) each frame |
| 8e27 | writeAnimWritePtr | 16-bit write pointer for the write-anim block; seeded from displayListVramTile and advanced per pass (seedWriteAnimWorkBlock/appendWriteAnimBlockRowOnPhase) |
| 8e29 | writeanimPhaseRing | write-anim phase ring: bit 4 of the source byte rotated in each frame; low 3 bits gate the append phase (appendWriteAnimBlockRowOnPhase) |
| 8e2a | resetScanLatch | reset scan latch (0x8e2a) |
| 8e2b | writeanimCountdown | 16-bit write-anim countdown (low byte here, high byte 0x8e2c); drained per frame, at 0 hands off to the tail (advanceWriteAnimTileIndexOnCountdown) |
| 8e50 | scriptFrameTimer | Per-frame countdown for the attract/intro text-draw script; on expiry advances the script step and pulls the next byte |
| 8e51 | attractSubstate | Attract/demo sequence sub-state selector; indexes dispatch table 0x08a1; handlers inc/set it to advance phases |
| 8e52 | scriptStepCountdown | script down-counter gating attract-substate advance + the 14-row checksum, reloaded to 0x0d (0x8e52) |
| 8e53 | scriptColCheckTick | attract state-4 column-check tick countdown |
| 8e54 | scriptReadPtr | 16-bit script read cursor, paired with the script write cursor (0x8e54) |
| 8e56 | scriptWritePtr | 16-bit VRAM write pointer for the attract/text-draw script; bytes emitted through it, backed up one row (0x20) each pass |
| 8ef0 | signatureMismatchFlag | ($208C sets 1 on a signature mismatch) work-RAM ROM-signature mismatch flag |
| 8efe | attractEpilogueTick | counter bumped each time the shared epilogue reaches its HUD-integrity check |
| 8f00 | animScriptCursor | 16-bit cursor into the shared per-actor animation script; advanced past 3-byte {tile,colour,delay} entries; 0xff lead = control marker |
| 8f02 | targetSpawnArmLatch | one-shot spawn-arming latch for player-launched target actors: set 1 to gate re-entry, cleared each step pass to re-arm once per launch trigger |
| 8f03 | inputRotateLatch | shift latch: sampleJoystickIntoPlayerAimState rotates the complemented joystick's bit4 into bit0 each frame; its low 3 bits decide whether the aim bit4 is cleared (also touched by acquireTargetLockAndSetAimIndicator) |
| 8f04 | formationEnableFlag | formation enable flag (0x8f04) |
| 8f04 | ropeDrawCompleteFlag | rope draw complete flag (0x8f04) |
| 8f05 | ropeDrawExtendFlag | rope draw extend flag (0x8f05) |
| 8f06 | twotileAnimHold | two-tile animation hold countdown (reload 0x0c); decremented per frame, on 0 advances the phase |
| 8f07 | twotileAnimPhase | two-tile animation phase byte; incremented on hold expiry, its parity selects the source block |
| 8f08 | formationState | Enemy-formation launch state; 0 while gathering launch-ready slots, set 1 when full then dispatched (&3)-1 into launch handlers |
| 8f09 | ropeDrawStepTimer | rope draw step timer (0x8f09) |
| 8f0a | ropeDrawAnimPhase | rope draw anim phase (0x8f0a) |
| 8f10 | objectVelX | object mover X velocity word (0x8f10) |
| 8f12 | objectVelY | object mover Y velocity word (0x8f12) |
| 8f14 | ropeExtendState | rope-extend sub-state selector (0/1) dispatched by the rope state handler; this routine is its state-0 handler and advances it |
| 8f15 | targetScanCounter | target scan counter (0x8f15) |
| 8f16 | ropeExtendTimer | Rope-extend sub-timer, reloaded to 0x10 when a segment is added |
| 8f18 | ropeExtendIndex | rope-extend segment index: gates the extend (below 4), indexes the video-column table and the per-segment cell timer |
| 8f19 | ropeColumnVramPtr | 16-bit video-RAM column base (page 0x84) for the current rope segment, looked up from the column table |
| 8f1b | ropeExtendFrameIndex | rope-extend blit frame index 0..8 (0x8f1b) |
| 8f1c | ropeCellStateBase | rope cell state base (0x8f1c) |
| 8f20 | launchArmLatch | Arrow/rope launch arm latch: nonzero blocks re-arming launch flag 0x8f3f, seeded from 0x8d7a; cleared with 0x8d75 at wave end |
| 8f24 | waveTeardownState | Enemy-formation teardown dispatch state: state1 tears down wave, state2 walks boss down; nonzero gates new grabs/launch as busy |
| 8f28 | ropeCellTimers | base of four per-cell frame timers (stride 2) for the rope-cell state handlers |
| 8f30 | launchState | State selector for the arrow/rope launch state machine; per-frame driver dispatches (&7) into handlers 0..4 |
| 8f32 | hunterRecordPtr | work-RAM word holding the pointer to the most-recently-seeded hunter record |
| 8f34 | hunterSpawnCountdown | spawn countdown seeded 0x20 by launch state 2 on the non-flip path |
| 8f36 | waveHoldTimer | Inter-wave hold countdown; drains to 0 per frame to gate the next attack wave, reseeded 0x18/0x20/0x30 |
| 8f37 | tileAnimParity | per-frame tile-animation parity counter |
| 8f38 | waveOuterPhase | eagle-wave outer-phase counter; cleared when a wave seeds (alongside waveRecordsArrived 0x8f39), incremented on the 4th-wave re-arm |
| 8f39 | waveRecordsArrived | (gameplay sub-phase progress counter vs 0x8f3d) count of records arrived in the current attack wave; compared to wave count 0x8f3d |
| 8f3a | waveLaunchFlag | eagle-wave launch flag; set 1 when a wave is seeded, driveEagleWavePerFrame gates its driver on it being nonzero |
| 8f3b | eagleGridStepTick | eagle grid-advance frame tick; low 3 bits gate the every-eighth-frame grid marker step |
| 8f3c | waveRecordCount | eagle-wave record count = 2*waveIndex; driveEagleWavePerFrame walks this many records of the 0x8ae0 table |
| 8f3d | waveIndex | Current attack-wave index; bumped per wave (wraps after 4th), scales record counts and wave sounds |
| 8f3e | eagleFinishFlag | eagle grid-advance done latch: set 1 when the eagle reaches the grid edge (>=0xd0); diverts the approach machine to its reset epilogue |
| 8f3f | launchArmedFlag | One-shot arm flag for the arrow/formation launch; set when preconditions hold, cleared at init and when object spent |
| 8f40 | targetLock | 5-byte acquired-aim-target lock: +0 closest-distance/lock-active byte, +1..+2 the locked y-slot pointer (little-endian), +3..+4 the locked enemy-block pointer (block+1, little-endian); overlaps displayListDstPtr at 0x8f43 (multiplexed by game phase), accessed here as targetLock+3/+4 |
| 8f43 | displayListDstPtr | Destination pointer for the display-list interpreter, paired with source 0x8f45; advanced during the copy |
| 8f45 | displayListSrcPtr | Source/layout read pointer for the display-list interpreter, paired with dest 0x8f43; advanced during the copy |
| 8f47 | targetGroupCount | Targets in the current group; scaled x5 into HUD 0x8634 and 3x compared to hit tally 0x8f52 for end-level bonus |
| 8f48 | introDelayCksumWord | Dual use: an intro-phase delay timer (0x40/0x60/0x80, counting down) and the anti-tamper column-checksum pointer, stepped by 2 across 0x26-0x30; the delay-timer use is only partly pinned |
| 8f49 | launchSeqCounter | launch seq counter (0x8f49) |
| 8f4a | launchScriptPtr | Dual-use: 0xff-terminated object launch/dive-script pointer & 8-bit countdown firing at 0x40 in the launch path |
| 8f4b | hunterScriptPtr | 16-bit read-pointer into the lead hunter's active movement script (swoop; repointed to the dive script when the dive arms) |
| 8f4d | hudRefreshTick | hud refresh tick (0x8f4d) |
| 8f50 | playModeLatch | Multi-valued play-state latch (0/1/2): set by gameplay handler / post-countdown; gates alternate update paths + table select |
| 8f51 | introPhaseIndex | Level-intro phase selector (0..6); dispatched through the 0x6daa jump table, advanced by each phase handler |
| 8f52 | hitTally | Running tally of target hits; bumped per collision, compared vs group count 0x8f47 for end-level bonus, cleared on reset |
| 8f54 | introPhase5Toggle | level-intro phase-5 toggle byte incremented each 16-frame boundary; its new bit0 selects which display command is queued |
| 8f55 | tileChecksumLatch | once-only latch gating the playfield tile-region tamper checksum (verifyPlayfieldTileChecksumOnce/verifyPlayfieldTileChecksum) |
| 8f56 | tileSumOnceLatch | run-once latch for the playfield tilemap-sum integrity check (runObjectsElseVerifyTilemapChecksum sums once and sets 1); cleared/re-armed to 0 when the state-1 descending object reaches the bottom |
| 8f57 | secondaryTeardownFlag | state/flag ORed with waveTeardownState (0x8f24) to gate/abort the player-object update; base of a 4-byte block cleared at reset by resetBoardRamAndReseedSpawnCounters (role partially understood) |
| 8f5b | latchedEnemyX | Latched enemy screen-X; captured when the enemy X>=0x60, drives its animation-flag bits, cleared at phase reset |
| 8f5c | mainloopSubstateSelector | main-loop sub-state selector (&7), dispatched by dispatchMainLoopSubstate via the inline table at 0x0fe3; adjustCounterAndPaintBcdHudFields bumps it to advance the phase |
| 8f5d | hunterSpawnSubcounter | sub-counter bumped by launch state 2 on the flip path |
| 8f5e | substateField2Value | source value for adjustCounterAndPaintBcdHudFields's second BCD HUD field (drawn raw when <10, else re-encoded to packed BCD) |
| 8f5f | hunterSpawnCount | cumulative hunter-spawn-init counter: seedFreeEnemyRecordFromRoundTables bumps it (inc (hl), pc 0x11f2) once per freshly-initialised free enemy-record in the enemyActorTable (0x8ae0) pool, in lock-step with the adjacent activeEnemyCount (0x8d40) inc; unlike that per-wave spawn budget it is never reset, so it accumulates across the game; not read on the spawn path |
| 8f60 | substateField3Value | presence/source value for adjustCounterAndPaintBcdHudFields's third BCD HUD field: nonzero enables the field (drawn x2) and is folded into the field-1 counter |
| 8f61 | hunterSpawnFlipFlag | flip flag: when set, launch state 2 bumps a sub-counter instead of enqueuing the spawn display command |
| 8f62 | substateField1Counter | counter adjusted by adjustCounterAndPaintBcdHudFields and drawn x2 as its first BCD HUD field; the third-field source is added into it when present |
| 8f63 | animArmedLatch | One-shot latch: interior/rope sprite band has been built; gates re-setup, cleared on board reset and at rope terminal |
| 8ffe | bootStackTop | boot stack-pointer seed: SP=0x9000 then one unbalanced push (reserves the top word 0x8fff for romSelftestTally, keeping it above the stack so the vblank NMI's register-save cannot clobber it). |
| 8fff | romSelftestTally | ROM self-test pass tally; seeded to the bank count (8) and bumped once per matching bank, == 0x10 on a full pass; blankFillRowThenFinishAttractSetup requires 0x10 to finish setup. |
