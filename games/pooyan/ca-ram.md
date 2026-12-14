882b	Score-drip accumulator: the coin-1 drip step (accrueCreditFromCoin1Pulse) steps it +0x10 with a carry into coinageConfig, and the play-state actor handler (advancePlayStateToPhase7OnActorDelay) stamps 0x07 into it; the ROM-checksum writer at $585B also sets it to 1
88aa	MSB of the 3-byte BCD high score (88a8-88aa), 0x01 from power-on for the default high score of 10000; a new score is compared MSB-first here and copied down if higher
8903	Per-stage counter bumped on enemy arrival (capped from 9 to 8); bounds the rope-segment count (ropeSegmentCount at 8931 stays at most this minus 2), and its parity picks the spawn variant
8908	Phase counter drained once per phase and drawn as a 5-cell vertical HUD gauge; on reaching 0 it ends the phase and clears the rope
8920	Display sub-phase one-shot (byte 0, fired when 88b7 wraps at 0x1c); byte 0 is also the base of the 4-slot enemy-formation pointer table (stride 2), a role only partly pinned
892b	Blink phase byte: toggled when blinkCountdown (892a) expires, its parity selecting the tile pair; the object-animation path also seeds it to 0x08 and counts it down, so the cell is shared
892f	Shared frame countdown: seeded to 8 by the launch handler at $27C8, reloaded to 0x10 and decremented by spawnEnemyTargetOrAnimateLaunchFlipTile; each time it reaches 0 the 892e byte is incremented. The eagle path writes it too
8a43	Base of the sound-command ring buffer (slots 8a43-8a5e), filled with 0xff (empty) at boot; enqueueSoundCommandRing writes into it
8c78	Base of the 6-slot hunter record table (stride 0x18, scanned downward), seeded by launch state 2; the eagle path seeds it too, so the table is shared
8c94	Y coordinate in the shared hunter/eagle actor table: seeded at launch, stepped by the target-actor state machine and moved by the velocity integrator; >>3 +4 is its grid row, matched within a 5-row window of the record's target row (ix+4)
8c96	X coordinate in the shared hunter/eagle actor table: seeded at launch, stepped down 4 per frame during the launch phase and moved by the velocity integrator; >>3 is its grid column, matched against the record's target column (ix+6) or one less
8d40	Active enemy count: incremented on spawn and decremented on despawn, gated against the threshold at 8901 and a cap of 6; its low 2 bits are an animation phase
8d41	Global animation frame counter: reseeded to 0x0a, bumped (skipping 0) as a sprite id, and used as an index into tile columns via &7 or &0x0f
8f16	Rope-extend sub-timer, reloaded to 0x10 when a segment is added
8f48	Dual use: an intro-phase delay timer (0x40/0x60/0x80, counting down) and the anti-tamper column-checksum pointer, stepped by 2 across 0x26-0x30; the delay-timer use is only partly pinned
