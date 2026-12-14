0000	Reset vector -- jump to cold-boot init.
0066	Vblank NMI -- the per-frame service. Acknowledge the interrupt, run the coin/credit corruption watchdog over the three redundant credit copies, drain one slot from the sound ring to the sound board, copy the sprite staging block to sprite RAM, tick the frame dividers and the play-phase ramp, and sample+debounce the two input ports.
01a4	Cold boot / hard reset -- set the interrupt mode, clear state, and enter attract.
01f9	Idle re-arm: if credits are banked show the credit screen, else stay in attract.
021c	Draw the insert-coin / credit screen.
022d	Start a game -- seed starting lives from the DIP switches and reset round state.
0278	Round boundary: lose a life (decrement the men-left count), roll to the other player or, when no men are left, to game over.
02ca	Set up a round and hold on the intro.
02e1	Busy-hold loop during the round intro.
02fd	Advance a level -- increment the level counter, run the board-complete bonus, then rebuild the board one level higher and faster.
031a	Initialise the round pacing and drop into the main loop.
0348	The main loop -- runs forever. Each pass re-seats the stack, kicks the watchdog, enables the vblank NMI, then runs the attract-demo autopilot (attract only), the player / board-transition dispatcher, mountain erosion, the jewel glitter, and the laser (which tail-chains the whole actor pipeline), then burns a level-scaled frame delay.
0371	Offer the final score to the high-score table, then reset the machine.
03ac	Reset state and show the setup screen.
03be	Enter play mode.
03e8	Attract-demo autopilot -- generate the synthetic joystick stream that plays the game by itself during the attract demo.
0673	Paint the playfield screen.
06ac	Jewel-glitter animator -- colour-cycle one on-screen jewel cell to make it twinkle.
1362	Seed the player's start state (position, step, sprite, phase) at the top of a board.
13c9	Player dispatcher + master board-transition gate. Count the transition timer down and, on expiry, vector to lose-a-life or advance-a-level per the post-transition mode byte.
13de	Advance the player one frame -- walk the control gates and vector to a move handler.
1420	Read the control input (real joystick in a game, the demo stream in attract).
1434	Advance the player one animation frame.
144c	Route the idle player by its pending move command.
1468	Reconcile the player's wind-up / move-command phase byte.
1493	Step the player one tile row (flipped arm) and clear the boundary latches.
14cd	Locate the player's tilemap cell and test for the goal tile.
1515	When aligned on a collectible, collect it; otherwise resolve the tile under the player.
1568	Resolve the player's terrain step -- classify the tile, arm a dig-carve reaction on dirt.
1659	Advance the player's walk animation frame.
167f	Step the player one tile row (unflipped arm).
16b9	Scan one row below the player cell for the goal / rescue tile.
1704	Resolve the player's horizontal terrain step and tile interaction.
184a	Commit the player's per-frame walk step.
186a	Stamp a fixed sprite frame and resolve the tile under the player.
186f	Resolve the tile under the player.
18cf	Collect a diamond-feature loot tile.
191f	Trigger a dig-carve reaction when the player moves into dirt.
19d0	Walk the player across the Pit and onto the ship at the far edge.
19e3	Draw the player's across-the-Pit walk frame.
1a02	Vertical move (climb / dig-down) + tile resolve. Collects crystals and diamonds; at the top rung with a diamond in hand it latches board-complete. Held motionless while the movement-blocker flag is set by an overlapping falling hazard.
1b5b	Stage the player's sprite record into the sprite-staging buffer.
23e8	Seed mountain erosion -- the erosion pointer and a level-scaled countdown (the mountain erodes faster every level).
241c	Erode the mountain one step per timer expiry. When the mountain is gone, route to the escape / rescue-ship path (level advance) or just play the mountain-gone sound.
24cf	Reset the shared reaction / laser sprite slot.
24f3	The laser. Fire on the fire button when facing horizontally, fly the bolt as a straight beam until it strikes a wall, and tail-chain the whole actor pipeline (digging / falling hazards -> chamber creature -> enemies -> enemy-3 / ship).
287a	Seed the falling-hazard / dig object record at board setup (resting type = arrow).
28ab	Stage a dig entity for spawn.
2934	Commit the staged dig entity into the live carve object.
29ad	Advance the dig-carve / falling-hazard object -- carve dirt, drop hazards, and capture player overlap.
2bd3	Compose the falling-hazard sprite record: shape from the hazard state, colour from the hazard type (rock vs arrow = same shape, different colour).
2bf2	Start the next dig / hazard spawn.
2c04	Spawn a hazard from a random non-empty drop-queue slot and paint it falling.
2c91	Flag when the dig target overlaps the player box.
2cb7	Capture the dig target on player overlap.
2d06	Advance the dig target.
2d4e	Land the dig target, stamp its tile, and request the capture sound.
2d6b	Stamp the 'ZONK!!' impact popup glyph column; clear the treasure latch and arm the board-transition timer.
2f2f	Seed the left-chamber creature and the Pit floor-reveal state for the board.
2f71	Left-chamber creature: bob horizontally and drop-and-reset repeatedly; also drive the Pit sliding-floor reveal once the goal zone is latched. Then continue the actor chain into enemies 1 and 2.
2f88	Reveal one Pit sliding-floor column.
2fb7	Draw a terrain column.
2fc0	Advance the chamber creature's animation clock.
2fd9	Set the chamber creature's sprite frame.
30de	Seed the enemy records and the per-level enemy speed.
312d	Drive enemy 1 (a rival explorer): run its maze-follow AI and render it (only once the board has ramped up).
316f	Drive enemy 2 (a rival explorer).
319d	Shared enemy mover / collision driver: maze-follow AI, the laser-hit test (kill + score), and the player-contact test (catch -> death).
33bc	Neighbour tile probe: is the tile in the probe row a wall?
33da	Neighbour tile probe: the pair one row back.
3410	Neighbour tile probe: the next tile in the probe row.
3425	Neighbour tile probe: the pair one row ahead.
3458	Enemy-catch countdown -- on expiry, take a life; otherwise flash the catch sprite.
3476	Enemy move preset: up.
347d	Enemy move preset: mirrored horizontal.
3484	Enemy move preset: down.
348b	Enemy move preset: unmirrored horizontal.
34da	Tick a dead / dormant enemy toward respawn.
34f0	Reseed the enemy's cadence and re-arm its state on respawn.
36fe	Seed enemy-3 / the two-sprite actor's spawn state.
3748	Drive the 2-sprite actor (enemy-3): the board-intro set-piece (fly the saucer and the tank into place), the live roaming enemy-3, or the descending rescue ship -- selected by the board phase.
37cf	Spawn the actor on the alternate (board-end) phase.
384a	Fly the rescue ship in; on landing, arm the level-advance transition.
38c8	Advance or rebuild the actor's twin sprite.
3945	Pace the actor's cadence.
3968	Ease the actor to rest.
3984	Spawn the actor's twin sprite.
3a13	Drive live enemy-3 (roaming, shootable like enemies 1 and 2).
3a4c	Stage enemy-3's two sprite records.
3a6f	Show the setup screen.
3b81	Show a fixed text screen.
3ba8	Hold on a fixed screen.
3bec	Board-complete bonus: pick the bonus tier (no treasure / all crystals / full treasure) and add 1000 to the score per bonus unit.
3cc1	Draw the shared HUD panel.
3d49	Draw the setup / credits panel.
3d7e	Colour-cycle a staged display column.
3d8a	Draw the GAME OVER text.
3dae	Convert a (row, col) cell to a tilemap offset (32*row + col).
3dc9	Derive the colour-RAM and video-RAM write cursors from a tilemap offset.
3ddb	Copy a capped run of tiles down a map column.
3dea	Copy a run of tiles down a map column.
3e01	Fill a colour-RAM column.
3e13	Colour-cycle a column.
3e1d	Fill a colour-RAM column at a cursor.
4632	Save the active player's record (level, lives, score) into the per-player mirror.
4644	Load the active player's saved record.
4673	Award an enemy kill (100 points displayed).
467b	Award a crystal (1000 points displayed).
4683	Award a diamond (2000 points displayed).
4689	Add BC (packed BCD) to the active player's score.
46af	Draw the score digits.
46f4	Draw the left-edge column.
472c	Redraw the score HUD.
4785	Draw the BEST SCORES TODAY label.
47a1	Draw the right-edge column.
47e1	Draw the PLAYER label.
4816	Paint a playfield strip.
483a	Draw the men-left panel.
4894	Draw the credits count.
48c4	Colour-cycle a panel column.
48e5	Draw the GAME OVER label.
492a	Draw the copyright line.
4b10	Disable the vblank NMI.
4b14	Enable the vblank NMI (set the LS259 mask bit).
4b1a	Step the 16-bit LFSR pseudo-random generator and return a random byte.
4b3c	Board-mode setup entry (mode C0).
4b40	Board-mode setup entry (mode 90).
4b44	Blank the screen.
4b46	Board-display setup.
4b55	Decode the DIP switches -- coinage, main-loop pacing, erosion base, cocktail / flip, starting lives -- and write the flip-screen latch.
4bc7	Initialise the score / high-score display.
4bea	Reset the score and the sound queue.
4bff	Busy-wait a number of vblank frames.
4c11	Clear sprite and attribute RAM.
4c1c	Clear the sprite-staging buffer.
4c27	Fill video RAM.
4c37	Fill colour RAM.
4c47	Silence the sound board.
4c4d	Enable the sound board.
4c57	Request a sound effect.
4c5b	Request a sound effect.
4c5f	Request a sound effect.
4c63	Request a sound effect.
4c67	Request a sound effect.
4c6b	Request the mountain-gone sound effect.
4c6f	Request a sound effect.
4c73	Request a sound effect.
4c77	Request a sound effect.
4c7b	Request a sound effect.
4c7f	Request a sound effect.
4c83	Request a sound effect.
4c8b	Request a sound effect.
4c8f	Request a sound effect.
4c93	Request a sound effect.
4c97	Request a sound effect.
4c9b	Request a sound effect.
4c9f	Request the dig / carve sound effect.
4ca3	Request a sound effect.
4ca5	Append a sound command (bit 7 set) to the 8-slot sound ring.
4cbf	Submit the player's score as a high-score candidate.
4cca	Render the score readouts / high-score table.
4d0c	Unpack a 16-bit score into digit tiles.
4d3a	Insert the candidate score into the descending three-entry high-score table.
4df8	Show the high-score reward screen and start initials entry.
4eea	Per-frame initials-entry handler: joystick steps the letter, fire commits.
4f26	Step the current initial letter down.
4f38	Step the current initial letter up.
4f47	Colour-test screen.
02a1	Two-player handoff: give the turn to player 2 if player 1 just played and player 2 has men; else to player 1 if they have men; else to player 2, or game over when neither has any.
