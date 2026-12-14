0000	on reset, jump straight to cold-boot setup
0066	save the interrupted code's registers for the frame service
006a	acknowledge the interrupt so a second vblank cannot re-enter
006d	read the banked credit count
0070	compare against the cap of ten
0072	credit count past its cap means corruption, cold-reset
0076	read the first redundant credit copy
0079	cross-check it against the count
007a	a disagreeing copy means corruption, cold-reset
007d	read the second redundant credit copy
0081	second copy disagrees, cold-reset
0084	read the sound ring read index
0088	read the sound ring enqueue head
008c	read index caught the head, ring empty this frame
0090	wrap the read index around the eight-slot ring
0092	store the advanced read index
0095	point at the sound ring base
009a	index the next queued sound slot
009b	read the queued sound command
009c	consume the slot
009e	check the pending marker in the high bit
00a0	no pending marker, skip firing
00a2	fire the queued command to the sound board
00a5	point at hardware sprite RAM
00a8	point at the sprite staging block
00ab	copy thirty-two bytes, eight sprites
00ae	blit the staged sprites into sprite RAM
00b0	read the frame-wait countdown
00b3	tick it down one frame
00b4	store the countdown the pacer polls
00b7	read the first one-second divider
00be	not yet a full second, skip the reload
00c0	borrow from the counter beneath the divider
00c7	reload sixty frames
00c9	restart the first one-second divider
00cc	read the second one-second divider
00d3	not a full second yet, skip
00d5	read the play-phase counter
00d8	advance it once per second
00d9	store the play-phase counter
00dc	reload sixty frames
00de	restart the second divider
00e1	read the previous coin/start sample
00e5	read the coin/start input port
00e8	did two reads in a row agree?
00e9	unsettled, do not latch yet
00eb	latch the settled coin/start value
00ee	roll the coin/start sample forward
00f1	read the previous joystick sample
00f5	read the joystick/dig port
00f8	did two joystick reads agree?
00f9	unsettled, do not latch yet
00fb	latch the settled joystick value
00fe	roll the joystick sample forward
0101	read the settled coin/start switches
0105	point at the coin-line detector
0108	test the coin-slot-1 switch line
010a	line idle, check for a completed pulse
010c	line asserted, arm the coin detector
010e	no bank this frame, on to the start slots
0110	was the coin detector armed last frame?
0111	disarm the coin detector
0113	check for the armed marker
0115	no completed pulse, skip banking
0117	read the banked credit count
011a	bank one credit
011b	compare against the cap of ten
011f	clamp the credit count to nine
0121	store the new credit count
0124	update the first redundant copy
0127	update the second redundant copy
012a	read the variant override
012e	variant set, always show the credit screen
0130	read the game mode
0136	a game is already in play, suppress the action
0139	unmute the audio
013c	play the coin-insert sound
013f	show the insert-coin credit screen
0142	read the variant override
0146	variant set, service the start slots
0148	read the game mode
014e	a game is in play, do not service start slots
0150	read start-slot 1's coins-per-credit cost
0154	select player 1 as the starting mode
0156	point at the start-1 detector
0159	test the start-slot-1 switch line
015b	line asserted, check for a completed pulse
015d	idle, arm the start-1 detector
015f	move on to start slot 2
0161	was the start-1 detector armed?
0162	disarm the start-1 detector
0164	check for the armed marker
0166	completed pulse, try to pay for a 1-player start
0168	read start-slot 2's coins-per-credit cost
016c	select player 2 as the starting mode
016e	point at the start-2 detector
0171	test the start-slot-2 switch line
0173	line asserted, check for a completed pulse
0175	idle, arm the start-2 detector
0177	no start this frame, re-arm and return
0179	was the start-2 detector armed?
017a	disarm the start-2 detector
017c	check for the armed marker
017e	no completed pulse, re-arm and return
0180	read the banked credit count
0183	deduct the coins-per-credit cost
0184	not enough credits banked, re-arm and return
0186	store the reduced credit count
0189	update the first redundant copy
018c	update the second redundant copy
0190	record the chosen player count as the game mode
0193	mirror the game mode
0196	mirror the game mode again
0199	start a fresh game
019e	re-arm the interrupt for the next frame
01a1	restore the interrupted code's registers
01a3	return to the interrupted code
01a4	disable interrupts while the machine is seeded
01a5	set interrupt mode 1
01a7	seat the stack at $83FF
01aa	switch the per-frame interrupt off
01af	clear the credit count
01b2	clear the first redundant credit copy
01b5	clear the second redundant credit copy
01b8	clear the game mode
01bd	seed the coin/start debounce latch
01c0	seed the coin/start rolling sample
01c5	idle the start-1 detector
01c8	idle the start-2 detector
01cb	rotate the idle pattern for the coin line
01cc	idle the coin detector
01cf	clear the score and sound queue
01d2	ready the score and high-score tables
01d5	unmute the audio
01d8	blank the board screen
01db	run the one-time display setup
01de	play the boot sound
01e3	make player 1 the active player
01e6	decode the cabinet dip switches
01ec	burn a long start-up settle delay
01ef	keep settling until the delay expires
01f1	hold for sixty frames
01f3	wait out the hold
01f6	hand off to the attract reset epilogue
01f9	hard-restart the stack at $83FF
01fc	turn the per-frame interrupt on
0201	make player 1 the active player
0204	commit the cabinet dip settings
0207	read the banked credit count
020b	credits present, show the credit screen
020e	mute the audio for attract
0213	clear the game mode
0216	paint the fixed attract screen
0219	enter the attract play demo
021e	arm the credit-standby game mode
0221	hard-restart the stack at $83FF
0224	turn the per-frame interrupt on
0227	blank the screen and seed the fills
022a	hold the static credit screen forever
022d	seat the stack at $83FF
0232	clear the round-variant selector
0235	turn the per-frame interrupt on
0238	unmute the audio
023b	blank the screen for the first board
023e	play the game-start sound
0241	clear the score and sound queue
0244	decode the difficulty and lives dip switches
0247	read the loop-pacing base
024a	seed the main-loop pacing delay
024f	start at level 1
0252	read the starting-lives dip value
0255	seed the men-left count
025a	select player 1's record
025d	prime player 1's saved record
0262	select player 2's record
0265	prime player 2's saved record
0268	read the chosen starting player
026b	select the starting player's record
026e	load the starting player into the live slot
0271	read the men-left count
0274	count the man about to play
0275	store the men-left total
0278	read the game mode
027d	no live round, hand off to the reset epilogue
0280	read the active player's men-left count
0283	dock one man, the death path
0284	store the reduced men-left count
0287	persist the player's record so progress survives
028a	read the game mode again
028e	second leg, defer to the phase sequencer
0290	clear the other player's backup man count
0294	select player 1
0297	read this player's reserve man count
029b	men in reserve, set up the next round
029e	none left, go to game-over teardown
02a1	read the active player
02a6	player 2 just played, try player 1
02a9	hand the turn to player 2
02ac	read player 2's reserve men
02b0	player 2 has men, go set up their round
02b5	hand the turn to player 1
02b8	read player 1's reserve men
02bc	player 1 has men, go set up their round
02c0	hand the turn to player 2
02c3	read player 2's reserve men
02c7	neither player has men, go to game over
02ca	make the selected player's progress live
02cd	configure the round from the dip switches
02d0	unmute the audio
02d3	build the board screen
02d6	play the round-start sound
02db	arm the intro for eight passes
02de	paint the men-left hud panel
02e1	repaint the players hud label
02e6	hold for ten frames
02e9	repaint one playfield strip
02ee	hold for five frames
02f1	read the intro pass count
02f4	count down one intro pass
02f5	store the pass count
02f8	more passes, loop the intro
02fa	intro done, set up the round loop
02fd	read the game mode
0302	no live game, hand off to the reset epilogue
0305	read the level counter
0308	count this level cleared
0309	store the higher level
030c	persist the new level into the backup
0311	rebuild the screen for the new level
0314	show and hold the level bonus screen
0317	persist the score the bonus screen added
031a	play the round-start sound
031d	restore the active player's record
0320	paint the whole board screen
0323	read the game mode
0329	in real play, draw the players hud panel
032c	seed the tracked object's start state
032f	reseed the terrain-column reveal
0332	reset the dig/push reaction machine
0335	read the current level
0339	read the pacing base
033c	subtract the level so higher levels pace faster
033d	store the main-loop idle delay
0342	clear the first sound slot
0345	clear the play-phase counter
0348	re-seat the stack at $83FF each pass
034b	pet the watchdog so the board does not reset
034e	re-arm the vblank interrupt for the frame
0351	read the game mode
0356	in attract, generate the auto-player's move
0359	run the object and state dispatcher
035c	step the terrain-column reveal
035f	recolor the next glittering diamond
0362	drive the laser and the actor pipeline
0365	read the level-scaled frame delay
036a	burn the inner pacing delay
036d	keep pacing until the delay expires
036f	loop for the next frame, forever
0371	hard-restart the stack at $83FF
0374	play the game-over jingle
0377	read the player-count byte
037d	no real game to finish, reset to attract
0381	rebuild the game-over display
0386	hold the game-over screen a moment
038b	select player 1 to finish first
038e	offer player 1's score to the table
0391	read the rank the score placed at
0395	if it placed, run initials entry
0398	read the player-count byte
039b	select player 2
03a0	one-player game, skip player 2
03a2	offer player 2's score to the table
03a5	read the rank the score placed at
03a9	if it placed, run initials entry
03ae	clear the game mode for a fresh attract pass
03b2	no active player, arm the secondary state
03b5	commit the cabinet dip settings
03b8	paint and hold the setup screen
03bb	hand off to the re-arm entry handler
03c0	flip the game mode to active play
03c5	seed the demo's starting steering heading
03c8	arm the secondary game-state byte
03cd	seed the demo to run at level 3
03d0	mute the audio while the round is set up
03d3	commit the cabinet dip settings
03d8	set the loop-pacing base
03dd	seed the demo-steer service countdown
03e2	reset the demo-steer band hint
03e5	hand off to the round init and main loop
03e8	read the free-running frame counter
03ec	on wrap to zero, repaint the hud panel
03ef	read the 30-frame service countdown
03f2	tick it down one frame
03f3	store the countdown
03f6	not yet, skip the periodic chores
03fa	reload the 30-frame countdown
03fd	read the object's state-lockout timer
0401	object mid-sequence, give up the frame
0402	read the board-end phase
0406	not mid-spawn, step one column's color
0409	is the tracked object live this frame?
040d	no live object, leave the last move standing
040e	read the object's Y position
0411	offset to the probe point inside its box
0414	read the object's X position
0417	offset to the probe point inside its box
041a	read the cached maze-band hint
041f	hint in the top band, scan it
0423	hint in band 7, scan there
0428	hint in band 10, scan there
042d	hint in band 14, scan there
0432	hint in band 23, scan there
0435	hint in the last band, scan there
0438	wall line at 0x30
043d	split at 0x37
0440	steer dir 4
0443	else steer dir 2
0446	wall line at 0x38
044b	split at 0x57
044e	steer dir 2
0451	else steer dir 4
0454	wall line at 0x58
0459	split at 0x3f
045c	steer dir 4
045f	else steer dir 2
0462	wall line at 0x40
0467	split at 0x67
046a	steer dir 2
046d	else steer dir 4
0470	wall line at 0x68
0475	split at 0x53
0478	steer dir 4
047b	else steer dir 2
047e	wall line at 0x54
0483	split at 0x8f
0486	steer dir 2
0489	else steer dir 4
048c	wall line at 0x90
0491	split at 0x7f
0494	steer dir 4
0497	else steer dir 2
049a	wall line at 0x80
049f	split at 0xbf
04a2	steer dir 2
04a5	else steer dir 4
04a8	wall line at 0xc0
04ad	split at 0x9f
04b0	steer dir 4
04b3	else steer dir 2
04b6	wall line at 0xa0
04bb	split at 0xc7
04be	steer dir 2
04c1	else steer dir 4
04c4	wall line at 0xc8
04c9	split at 0xbf
04cc	steer dir 4
04cf	else steer dir 2
04d2	wall line at 0xc0
04d7	split at 0xdf
04da	steer dir 2
04dd	else steer dir 4
04e0	wall line at 0xe0, bottom of the top band
04e3	no top-band wall matched, fall into band 7
04e5	split at 0xd7
04e8	steer dir 4
04eb	else steer dir 1
04ee	entering band 7, restamp the band hint
04f3	wall line at 0xd8
04f8	split at 0xb0
04fb	steer dir 1
04fe	else steer dir 4
0501	wall line at 0xb0
0506	split at 0xe7
0509	steer dir 4
050c	else steer dir 1
050f	wall line at 0xe8
0512	no band-7 wall matched, fall into band 10
0514	split at 0xa8
0517	steer dir 1
051a	else steer dir 8
051d	entering band 10, restamp the band hint
0522	wall line at 0xa8
0527	split at 0xd8
052a	steer dir 8
052d	else steer dir 1
0530	wall line at 0xd8
0535	split at 0x48
0538	steer dir 1
053b	else steer dir 4
053e	wall line at 0x48
0543	split at 0xdf
0546	steer dir 4
0549	else steer dir 1
054c	wall line at 0xe0
054f	no band-10 wall matched, fall into band 14
0551	split at 0x18
0554	steer dir 1
0557	else steer dir 8
055a	entering band 14, restamp the band hint
055f	wall line at 0x18
0564	split at 0xc0
0567	steer dir 8
056a	else steer dir 2
056d	wall line at 0xc0
0572	split at 0x2f
0575	steer dir 2
0578	else steer dir 8
057b	wall line at 0x30
0580	split at 0xa8
0583	steer dir 8
0586	else steer dir 2
0589	wall line at 0xa8
058e	split at 0x47
0591	steer dir 2
0594	else steer dir 8
0597	wall line at 0x48
059c	split at 0xa0
059f	steer dir 8
05a2	else steer dir 2
05a5	wall line at 0xa0
05aa	split at 0x57
05ad	steer dir 2
05b0	else steer dir 8
05b3	wall line at 0x58
05b8	split at 0x80
05bb	steer dir 8
05be	else steer dir 2
05c1	wall line at 0x80
05c6	split at 0x5f
05c9	steer dir 2
05cc	else steer dir 8
05cf	wall line at 0x60
05d2	no band-14 wall matched, fall into band 23
05d4	split at 0x6c
05d7	steer dir 8
05da	else steer dir 1
05dd	entering band 23, restamp the band hint
05e2	wall line at 0x6c
05e7	split at 0x58
05ea	steer dir 1
05ed	else steer dir 8
05f0	wall line at 0x58
05f5	split at 0x5c
05f8	steer dir 8
05fb	else steer dir 1
05fe	wall line at 0x5c
0603	split at 0x50
0606	steer dir 1
0609	else steer dir 8
060c	wall line at 0x50
0611	split at 0x58
0614	steer dir 8
0617	else steer dir 1
061a	wall line at 0x58
061f	split at 0x28
0622	steer dir 1
0625	else steer dir 8
0628	wall line at 0x28
062d	split at 0x48
0630	steer dir 8
0632	else steer dir 1
0634	wall line at 0x48
0637	no band-23 wall matched, fall into band 30
0639	split at 0x18
063c	steer dir 1
063e	else steer dir 8
0640	entering band 30, restamp the band hint
0645	wall line at 0x18
064a	split at 0x38
064d	steer dir 8
064f	else steer dir 2
0651	wall line at 0x38
0656	split at 0x2f
0659	steer dir 2
065b	last band always resolves, steer dir 8
0661	chosen move, direction 1
0665	chosen move, direction 2
0669	chosen move, direction 4
066d	chosen move, direction 8
066f	hand the move to the mover as the demo joystick
0672	done for this frame
0675	wait a frame so the prior display settles
0678	target the tilemap the display reads
067b	default to the first tile image
067e	read the display-mode byte
0681	test which screen variant to paint
0683	mode bit set, keep the first tile image
0685	else use the other tile image
0688	1024 cells, the whole 32x32 grid
068b	copy the tile image over the tilemap
068f	let another frame pass
0692	target the color map
0695	the fixed color image
0698	1024 color cells
069b	tint the tiles with the color map
069d	stamp the left edge column
06a0	repaint the score HUD
06a3	stamp the right edge column
06a8	arm the gem-glitter counter
06ac	resting color 3 for idle gem cells
06ae	resting color 7 for idle gem cells
06b0	read the glitter counter
06b3	step the counter down one
06b4	store the stepped counter
06b7	counter at 4 selects the shared gem
06b9	go recolor that gem
06bb	test for wrap to zero
06bc	still counting, pick this frame's gem
06be	wrapped, reload the counter to 8
06c0	store the reloaded counter
06c3	color cell of the shared gem
06c6	its on-screen glyph
06c9	read the glyph shown there
06ca	is the diamond still glittering
06cc	yes, advance its color one shade
06ce	collected, hold it at resting color 3
06d0	counter at 7 selects this gem
06d2	no, try the next gem
06d4	its color cell
06d7	its on-screen glyph
06da	read the glyph shown
06db	still a glittering diamond
06dd	yes, advance its color
06df	collected, hold resting color 7
06e1	counter at 6 selects this gem
06e3	no, try the next gem
06e5	its color cell
06e8	its on-screen glyph
06eb	read the glyph shown
06ec	still glittering
06ee	yes, advance its color
06f0	collected, hold resting color 3
06f2	counter at 5 selects this gem
06f4	no, try the next gem
06f6	its color cell
06f9	its on-screen glyph
06fc	read the glyph shown
06fd	still glittering
06ff	yes, advance its color
0701	collected, hold resting color 7
0703	counter at 3 selects this gem
0705	no, try the next gem
0707	its color cell
070a	its on-screen glyph
070d	read the glyph shown
070e	still glittering
0710	yes, advance its color
0712	collected, hold resting color 7
0714	counter at 2 selects this gem
0716	no, use the last gem
0718	its color cell
071b	its on-screen glyph
071e	read the glyph shown
071f	still glittering
0721	yes, advance its color
0723	collected, hold resting color 3
0725	counter 1 or any stray value, this gem
0728	its on-screen glyph
072b	read the glyph shown
072c	still glittering
072e	yes, advance its color
0730	collected, hold resting color 7
0732	read the gem's current color
0733	step to the next shade
0734	wrap across the eight shades
0736	write the glittering color
1364	reset the explorer to its start spot
1369	set the explorer's start column
136e	start tile row near the top
1373	start tile column
1378	default explorer sprite
137d	seed the vertical step pacing
1380	seed the horizontal step pacing
1385	default facing sprite
138a	stamp the start-state seed byte (never read)
138f	clear the walk animation phase
1392	clear the motion marker
1395	clear the collision reaction
1398	clear the reaction timer
139b	clear the expected-tile scratch
139e	clear the tile-ahead scratch
13a1	clear the prize gate
13a4	clear the goal-cross flag
13a7	clear the treasure-collected flag
13aa	clear the busy-this-frame flag
13ad	explorer starts inactive until spawned
13b0	clear the left dig-seam flag
13b3	clear the right dig-seam flag
13b6	clear the push-block flag
13b9	clear the state-lockout timer
13bc	clear the board-end phase
13bf	clear the post-timer mode
13c2	reset the crystal count
13c5	reset the diamond count
13c9	read the state-lockout timer
13cd	idle, run the object per-frame update
13cf	timer running, tick it down
13d0	store the ticked timer
13d3	still running, hold locked this frame
13d4	expired, read the post-timer mode
13d8	mode zero, route to the round boundary
13db	else advance to the next level
13de	read the busy-this-frame flag
13e2	mid-work, restage its record and stop
13e5	read the explorer-active flag
13e9	no live explorer, nothing to advance
13ea	read the board-end phase
13ee	board ending, skip the move
13ef	load the vertical move delta
13f3	load the horizontal move delta
13f7	read the dig-collision state
13fb	dig armed, stamp frame then resolve tile
13ff	past armed, restage the record
1402	read the motion marker
1406	in-motion marker, step the walk frame
1409	positive marker, run the walk step
140c	read the goal-reached latch
1410	goal not reached, step from control input
1412	goal crossing recorded
1415	walk forward past the crossing
1416	carry an actor's walk one frame and, at the far ΓÇª
1419	read the pit-floor reveal cursor
141d	reveal done, resolve the tile under it
1420	read the collision-reaction state
1424	reaction owns the frame, defer the move
1427	read the game mode
142a	attract-demo mode or higher
142c	load the demo steering
142f	in demo, steer from the demo stream
1431	in play, read the debounced joystick
1434	hold the move command
1435	read the object mode byte
1439	at rest, route on the command
143b	first direction bit set
143d	step the walk frame
1440	second direction bit set
1442	run the momentum walk step
1446	mode negative, step the walk frame
1449	else run the walk step
144c	move command first direction bit
144e	step the explorer the flipped way
1451	second direction bit
1453	step the explorer along the row
1457	either wind-up direction bit
1459	reconcile the wind-up phase
145b	standing still, reset the walk phase
145e	read the goal-reached latch
1462	at the goal, run the goal handler
1465	else defer, restage the record
1468	read the wind-up phase byte
146b	already settled on this command
146c	yes, dispatch the move now
146f	nothing armed yet
1472	arm the wind-up high, keep the command
1474	store the armed phase
1477	then dispatch the move
1479	step the wind-up down one notch
147b	store the stepped phase
147e	does the command still read out
1481	still winding, defer this frame
1485	wind-up done, snap to the command
1488	defer once more this frame
148b	command bit 2 selects the handler
148d	stamp the frame then resolve the tile
1490	else step and resolve the tile
1493	read the busy/defer flag
1497	held off, restage the record
149c	force the step sprite
149f	read the explorer position
14a2	subtract the step offset
14a3	add the rounding bias
14a5	reduce the position to a tile row
14ad	count rows down from the top
14af	store the explorer tile row
14b3	is this the boundary row
14b5	no, locate the cell
14b7	boundary row, is the dig latch pending
14bb	not pending, locate the cell
14bf	consume the dig latch
14c2	clear the pending dig spawn
14c7	arm the dig target phase
14ca	build the dig object's record
14cd	read the explorer column position
14d0	add the rounding bias
14d3	reduce to the tile column
14d9	store the tile column
14e0	fold the tile row into the cell offset
14ea	add the tile column
14eb	tilemap base
14ee	form the cell address
14ef	store the explorer's cell pointer
14f2	point at that cell
14f8	clear the tile-ahead scratch
14fb	peek the cell one step ahead
14fe	is it the goal tile
1500	no, resolve the tile under it
1502	read the explorer's cross-axis position
1505	add the alignment bias
1507	grid-aligned on the cross axis
1509	off-grid, resolve the tile
150c	reached the goal, latch it
150f	mark the goal crossing active
1512	walk on toward the crossing
1515	read the tile under the explorer
1518	save it as the current tile
151b	seed the expected tile
1520	is the explorer grid-aligned
1522	off-grid, resolve the terrain
1525	sitting on a crystal
1527	no, check for diamond loot
1529	score the crystal
152c	read the crystal count
1530	count the crystal
1533	blank the cell and walk on
1536	diamond tile
153a	another diamond tile
153e	another diamond tile
1540	not loot, resolve the terrain
1542	read the diamond one-shot latch
1546	latch armed, always score
1548	a dig spawn is active
154c	blocked, resolve the terrain instead
154f	arm the diamond latch
1552	score the diamond
1555	read the diamond count
1559	count the diamond
155c	point back at the collected cell
1562	blank the collected cell
1565	walk on
1569	sitting on the prize/feature tile
156d	latch the prize gate
1571	sitting on the goal tile
1575	latch the goal
1578	solid tile under it
157a	hold, defer this frame
157d	solid tile
157f	hold in place
1582	solid tile
1584	hold in place
1587	solid tile
1589	hold in place
158c	diagonal-block tile
158e	hold in place
1591	diagonal-block tile
1593	passable only when the offset bit is set
1597	below the solid band, keep testing
159b	solid band, hold
15a0	above the band, settle
15a2	offset gate bit for the diagonal block
15a4	gate clear, hold
15a9	below the pushable band, settle
15ad	above the pushable band, settle
15b0	index into the pushable band
15b4	eight entries per tile, one per sub-offset
15be	add the sub-tile offset
15c2	expected-terrain table for the tile under
15c6	read the expected tile
15c7	save the expected tile
15ca	does the terrain match expected
15cb	match, settle
15ce	is the step grid-aligned
15d0	off-grid, look at the tile ahead
15d2	aligned, a pushable block met head-on
15d5	load the push-reaction timer
15da	arm the push reaction
15df	show the push sprite
15e2	restage the record
15e6	grid-aligned
15e8	yes, walk on
15ea	read the tile one step ahead
15ed	save the raw ahead tile
15f0	solid tile ahead
15f2	hold in place
15f5	solid ahead
15f7	hold in place
15fa	solid ahead
15fc	hold in place
15ff	diagonal block ahead
1603	solid ahead
1605	hold in place
160a	below the band, keep testing ahead
160e	above the band, settle on the under tile
1610	step the sub-offset down one
1611	offset gate bit
1613	gate set, hold
1618	below the pushable band, settle on under
161c	above the pushable band, settle on under
161f	index into the pushable band
1623	eight entries per tile, one per sub-offset
162d	add the sub-tile offset
1631	expected-terrain table for the tile ahead
1635	read the expected ahead tile
1636	save the tile-ahead expectation
1639	does the ahead tile match expected
163a	match, settle on the under tile
163c	mismatch, a pushable block ahead
163f	load the push-reaction timer
1644	arm the push reaction
1649	show the push sprite
164c	restage the record
164f	read the saved current tile
1653	read the expected under tile
1656	did the terrain change beneath it
1657	yes, arm the push, else walk on
1659	read the moving reference point
165d	read the explorer position
1660	offset from the reference
1661	store the new offset
1664	add the walk rounding bias
1666	the eight-step walk phase
1669	phase 0 is the rest point
166b	in motion, set the marker
166d	store the motion marker
1671	which half of the walk
1673	even walk sprite
1677	odd walk sprite
1679	set the walk sprite frame
167c	build the explorer's record
167f	read the overlap/defer flag
1683	held off, restage the record
1688	pre-load the step sprite
168b	read the explorer position
168e	add the step offset
168f	add the rounding bias
1691	reduce the position to a tile row
1699	count rows up from the bottom
169b	store the explorer tile row
169f	is this the trigger row
16a1	no, route the horizontal step
16a3	trigger row, is the dig latch pending
16a7	not pending, route the step
16ab	consume the dig latch
16ae	clear the pending dig spawn
16b3	arm the dig target phase
16b6	build the dig object's record
16b9	read the goal-reached latch
16bd	not latched, locate the cell
16c0	sprite says already on the goal
16c2	yes, latch the crossing
16c4	read the explorer column position
16c7	add the rounding bias
16ca	reduce to the tile column
16d0	store the tile column
16d7	fold the tile row into the cell offset
16e1	add the tile column
16e2	tilemap base
16e5	form the cell address
16e6	store the explorer's cell pointer
16e9	point at that cell
16ed	peek the cell one step ahead
16f0	is it the goal tile
16f2	yes, latch the crossing
16f4	peek that cell one row down
16f7	goal tile there
16f9	no, resolve the terrain step
16fb	latch the goal
16fe	mark the goal crossing active
1701	walk the explorer toward the goal
1706	clear the tile-ahead slot
1709	read the tile the actor steps onto
170c	publish it as the current tile
170f	save a second copy of that tile
1714	isolate the sub-cell grid alignment
1716	off the grid -> skip loot, classify terrain
1719	tile 58 = a 10-point crystal?
171b	not a crystal -> check diamonds
171d	award 10 points and its sound
1720	read the crystal pickup count
1723	bump it
1724	store the crystal count
1727	blank the cell and walk on
1729	tile 59 = a 20-point diamond?
172b	yes -> the diamond band
172d	tile 60 = diamond?
172f	yes -> the diamond band
1731	tile 61 = diamond?
1733	not loot -> classify terrain
1735	read the diamond-award latch
1739	latch already open -> award
173b	read the spawn-in-progress guard
173f	guard set this frame -> classify instead
1742	first open: arm the diamond latch
1745	award 20 points and its sound
1748	read the diamond pickup count
174b	bump it
174c	store the diamond count
174f	point at the actor's cell
1755	erase the collected loot from the field
1758	let the actor walk on
175c	tile 38 = the diamond feature marker?
1760	latch it so the diamond gate opens next frame
1764	tile 42 = a solid wall?
1766	blocked -> hold in place
1769	tile 65 = solid?
176b	blocked -> hold
176e	tile 193 = solid?
1770	blocked -> hold
1773	tile 201 = solid?
1775	blocked -> hold
1778	tile 149 = solid?
177a	blocked -> hold
177d	tile 196 = solid?
177f	blocked -> hold
1782	tile 197 = diagonal-only block?
1784	yes -> test the diagonal bit
1786	below tile 150?
1788	yes -> walkable-band check
178a	tile 154?
178c	150..153 solid band -> hold
178f	tile 158?
1791	158+ passable -> tile-ahead phase
1793	154..157: passable only on a diagonal step
1795	not diagonal -> hold
1798	tile 113 = walkable-band low?
179a	below the band -> tile-ahead phase
179c	tile 158?
179e	above the band -> tile-ahead phase
17a1	index the terrain table by tile - 113
17af	add the heading's low bits as the column
17b1	combine into the table offset
17b3	point at the expected-terrain table
17b7	read what terrain this heading expects
17b8	publish the expected tile
17bb	does it match the actual tile?
17bc	match -> tile-ahead phase
17bf	on a grid step?
17c1	off grid -> carry the mismatch forward
17c3	load the reaction period
17c6	arm the bump-reaction timer
17cb	set the bump reaction
17d0	show the bump-reaction sprite
17d3	hold and rebuild the record
17d7	on a grid step?
17d9	clear grid step -> walk on
17db	read the tile one step ahead
17de	record the raw tile ahead
17e1	tile 42 solid ahead?
17e3	blocked ahead -> hold
17e6	tile 65 solid ahead?
17e8	hold
17eb	tile 193 solid ahead?
17ed	hold
17f0	tile 196 diagonal block ahead?
17f2	yes -> step heading, test bit 2
17f4	tile 149 solid ahead?
17f6	hold
17f9	tile 150?
17fb	below 150 -> tile-ahead table check
17fd	tile 154?
17ff	154+ passable ahead -> final check
1801	step the heading down by one
1802	diagonal bit still set?
1804	blocked ahead -> hold
1807	tile 113 band low?
1809	below band -> final check
180b	tile 158?
180d	above band -> final check
1810	index the table by tile - 113
181e	add the stepped heading as the column
1820	combine into the table offset
1822	point at the tile-ahead expected table
1826	read the expected tile ahead
1827	publish the tile-ahead expectation
182a	does it match the actual tile ahead?
182b	match -> final check
182d	load the reaction period
1830	arm the bump-reaction timer
1835	set the bump reaction
183a	show the bump-reaction sprite
183d	hold and rebuild the record
1840	reload the actual current tile
1844	reload the expected-tile scratch
1847	did the current-tile check leave a mismatch?
1848	mismatch -> bump-react instead of walking
184a	read the per-frame walk step
184e	read the walk position accumulator
1851	advance it by the step
1852	store the advanced position (wraps in a byte)
1855	bias the position by 3
1857	take the low-3-bit walk phase
1859	store the walk phase
185c	test the phase bit that alternates frames
185e	first walk frame
1860	first half of the stride -> keep it
1862	second walk frame
1864	commit the two-frame walk sprite
1867	build the display record
186c	stamp the default animation frame
186f	read the object's vertical position
1872	bias it by 3
187c	flip to a map row so screen-top is row 31
187e	store the map row
1882	read the object's horizontal position
1885	add the caller's column bias
1886	add the fixed pixel margin
1888	keep the biased position for the boundary test
188f	store the map column
18a1	write into video RAM (tilemap)
18a4	form the cell's video address
18a5	publish the cell pointer
18ae	clear the tile-ahead slot
18b1	read the tile under the object
18b4	publish it as the current tile
18b7	save a second copy
18bb	tile 39 = the goal ship tile?
18bd	not the goal -> collect or dig
18bf	latch that the goal was reached
18c2	read the horizontal position
18c5	past the crossing point (83)?
18c7	before it -> still collect, goal latched
18c9	record where the actor crossed
18cc	hand off to the walk-onto-ship step
18d1	only on the last sub-step before a cell edge
18d3	not on the edge -> dig-arm classifier
18d6	tile 58 = a 10-point crystal?
18d8	no -> check diamonds
18da	award 10 points and its sound
18dd	read the crystal count
18e0	bump it
18e1	store the crystal count
18e4	blank the cell and keep moving
18e6	read the diamond-feature enable
18ea	diamond feature off -> dig-arm
18ed	tile 59 = a diamond?
18ef	yes -> the diamond award
18f1	tile 60 = diamond?
18f3	yes -> the diamond award
18f5	tile 61 = diamond?
18f7	not a diamond -> dig-arm
18f9	read the diamond-award latch
18fd	latch open -> award
18ff	read the spawn-in-progress guard
1903	guard set -> defer to the dig-arm
1906	first open: arm the diamond latch
1909	award 20 points and its sound
190c	read the diamond count
190f	bump it
1910	store the diamond count
1913	point at the actor's cell
1919	erase the collected loot
191c	keep the actor moving
1920	tile 54?
1922	below 54 -> classify
1924	tile 58?
1926	54..57 handled elsewhere -> defer
1929	tile 42 = always a dig hit?
192b	arm the reaction
192e	tile 43?
1930	arm the reaction
1933	tile 65?
1935	arm the reaction
1938	tile 193?
193a	arm the reaction
193d	tile 149?
193f	arm the reaction
1942	tile 196 = conditional hit?
1944	yes -> test the bit-2 gate
1946	tile 150?
1948	below 150 -> diggable test
194a	tile 154?
194c	154+ -> keep moving
194f	sub-cell offset bit 2 set?
1951	gate open -> arm the reaction
1954	tile 113 = diggable low?
1956	below diggable -> keep moving
1959	tile 154?
195b	above diggable -> keep moving
195f	index the terrain table by tile - 113
196d	add the sub-cell offset as the column
196f	combine into the offset
1971	point at the expected-terrain table
1975	read the expected terrain here
1976	record the expected tile
1979	matches the actual tile?
197a	match -> nothing carved, keep moving
197c	load the reaction period
197f	reload the carve-reaction timer
1984	set the dig reaction
1989	show the carve sprite
198d	exactly on a cell boundary?
198f	boundary -> no adjacent cell, arm reaction
1991	read the adjacent cell's tile
1994	record the adjacent tile
1997	adjacent tile diggable?
1999	no -> arm the reaction
199b	tile 154?
199d	above diggable -> arm the reaction
199f	index by adjacent tile - 113
19ad	add the sub-cell offset as the column
19af	combine into the offset
19b1	point at the adjacent-cell terrain table
19b5	read its expected terrain
19b6	record the tile-ahead expectation
19b9	read the actor's dig-arm state
19bd	not armed -> just build the record
19c2	advance the dig-collision state
19c7	arm the dig timer
19ca	request the carve/dig sound
19cd	build the display record
19d0	read the per-frame horizontal step
19d4	read the horizontal position
19d7	advance it by the step
19d8	store the advanced position (wraps in a byte)
19db	test position bit 1 to alternate the frame
19dd	base walk frame
19df	even -> keep the base frame
19e1	mirrored walk frame
19e3	commit the walk frame
19e6	read the goal-crossing latch
19ea	not crossing -> build the record
19ed	read the horizontal position
19f0	reached the far edge (138)?
19f2	short of the edge -> build the record
19f7	arm the state-lockout timer
19fc	reset the vertical coordinate after crossing
19ff	build the display record
1a02	read the climb blocker flag
1a06	blocked by a falling hazard -> defer the frame
1a0b	set the default climb sprite
1a0e	read the vertical position
1a11	bias it by 3
1a1b	flip to a map row so screen-top is row 31
1a1d	store the map row
1a21	read the climb-axis position
1a24	top-rung column (35)?
1a26	not at the top -> continue
1a28	read whether a diamond is in hand
1a2c	no diamond yet -> defer the frame
1a31	at the top rung with a diamond -> board complete
1a34	defer this frame
1a37	below the crossing column (83)?
1a39	above it -> continue
1a3d	retreated below crossing -> clear the goal latch
1a40	reload the climb position
1a43	subtract the column bias
1a44	add the pixel margin
1a46	keep it as the boundary phase
1a4d	store the map column
1a5f	tile-map base
1a62	form the cell's video address
1a63	publish the cell pointer
1a6c	clear the tile-ahead slot
1a6f	read the tile under the object
1a72	publish it as the current tile
1a75	save a second copy
1a7a	at a cell boundary?
1a7c	off the boundary -> classify terrain
1a7f	tile 58 = a 10-point crystal?
1a81	no -> check diamonds
1a83	award 10 points and its sound
1a86	read the crystal count
1a8a	store the bumped crystal count
1a8d	blank the cell and step down
1a8f	tile 59 = a diamond?
1a91	yes -> collect the diamond
1a93	tile 60 = diamond?
1a95	yes -> collect the diamond
1a97	tile 61 = diamond?
1a99	not loot -> classify terrain
1a9b	record the diamond code (grants board-complete)
1a9e	award 20 points and its sound
1aa1	read the diamond count
1aa5	store the bumped diamond count
1aae	blank the collected cell
1ab1	step down and build the record
1ab5	tile 42 = solid?
1ab7	blocked -> defer the frame
1aba	tile 65 = solid?
1abc	blocked -> defer
1abf	tile 193 = solid?
1ac1	blocked -> defer
1ac4	tile 197 = conditional block?
1ac6	yes -> test the phase gate
1ac8	tile 149?
1aca	below 149 -> diggable test
1acc	tile 154?
1ace	149..153 solid band -> defer
1ad1	tile 158?
1ad3	158+ passable -> step down
1ad5	sub-cell phase bit 2 set?
1ad7	gate open -> diggable test
1ad9	gate closed -> blocked, defer
1adc	tile 113 = diggable low?
1ade	below diggable -> step down
1ae0	tile 158?
1ae2	above diggable -> step down
1ae5	index by tile - 113
1af3	take the sub-cell phase
1af5	invert it for the climb-axis table
1af7	combine into the table offset
1af9	point at the climb-axis terrain table
1afd	read the expected terrain here
1afe	record the expected terrain
1b01	matches the actual tile?
1b02	match -> pass through, step down
1b04	load the reaction period
1b07	reload the carve-reaction timer
1b0c	set the carve reaction
1b11	show the carve sprite
1b16	next sub-cell rolls onto a boundary?
1b18	boundary -> no adjacent cell, build record
1b1a	read the adjacent cell one step back
1b1d	record the adjacent tile
1b20	adjacent tile diggable?
1b22	no -> build the record
1b24	tile 158?
1b26	above diggable -> build the record
1b28	index by adjacent tile - 113
1b37	next sub-cell phase as the column
1b39	combine into the offset
1b3b	point at the adjacent-cell terrain table
1b3f	read its expected terrain
1b40	record the tile-ahead expectation
1b43	build the display record
1b45	read the per-step climb delta
1b49	read the climb-axis position
1b4c	step one row along the column
1b4d	store the stepped position
1b50	test bit 1 to alternate the walk frame
1b52	walk frame
1b54	even -> keep this frame
1b56	alternate walk frame
1b58	commit the walk sprite
1b5b	point at the object's 4-byte sprite record slot
1b5e	load the coordinate end-bias from the parameter block
1b62	read the object's Y coordinate
1b65	subtract bias for the leading record byte
1b66	store the biased leading byte into the record
1b68	read the object's sprite/animation code
1b6b	store the sprite code into the record
1b6d	read the object's attribute byte
1b70	store the attribute into the record
1b72	read the object's X coordinate
1b75	add bias for the trailing record byte
1b76	store the biased trailing byte into the record
23e8	write into video RAM (tilemap)
23eb	seed the mountain-erosion write cursor into the tilemap
23ee	read the current level
23f3	level times four so erosion speeds up per level
23f6	read the base erosion step delay
23f9	subtract four per level so erosion runs faster each level
23fa	seed the erosion step countdown
23fd	point at the erosion marker cell
2401	read that marker cell
2404	is it the trigger tile
2406	cue a sound when the trigger tile is present
2409	point at the mountain head cell
240d	read the head cell
2410	still holds its marker
2412	leave the tilemap alone otherwise
2413	stamp the cap tile into the head cell
2417	stamp the cap tile one row above
241c	read the round-startup frame ramp
241f	erosion stays dormant below frame 10
2421	wait until the ramp passes 10
2422	read the erosion step countdown
2425	tick the countdown
2426	run a step only on the final tick
2428	store the decremented countdown
242b	wait for the next frame
242c	cue the erosion step sound
242f	load the erosion write cursor
2433	read the cell one row above the cursor
2438	cell above is not the marker - clear it instead
243a	rewrite the marker one row up
243e	stamp the trail tile two rows above
2444	clear the cell above to the empty tile
2448	read the tile at the cursor
244d	empty tile - extend the fill column down
2451	solid-edge tile - extend the fill column down
2455	trigger tile - extend the fill column down
2459	wall tile - handle the wall case
245b	bump any other tile one animation frame
245c	store the advanced tile
245f	reseed the next erosion window
2462	read the cell to the left of the cursor
2467	left cell already empty - check the column below
2469	shift the left neighbour into the cursor
246c	read two cells to the left
246f	shift it into the left cell
2474	open the far slot with the empty tile
2477	reseed the next erosion window
247a	read the cell one row below
247f	still open below - keep extending the fill down
2481	read two rows below the cursor
2486	still open - keep extending the fill down
2488	cap the cell below the cursor
248c	clear the cursor to the empty tile
2490	reseed the next erosion window
2493	reload the erosion write cursor
2496	load the bottom-row boundary cell
249b	stop once the cursor passes the bottom row
249c	stamp the fill tile at the cursor
24a1	step the cursor down one row
24a2	store the advanced cursor
24a5	load the spawn trigger cell address
24aa	not the trigger cell - wait for the next frame
24ad	trigger cell reached - finalise the spawn
24b0	read the board-end spawn phase
24b4	phase 0 - mark the spawn reached
24b8	already past the first phase - nothing to do
24b9	read enemy-3 rescue-ship height
24be	enemy-3 not sunk far enough yet
24c1	re-top enemy-3 / the rescue ship
24c4	re-top its twin mirror
24c9	mark the mountain-gone spawn phase reached
24cc	cue the finalise / rescue sound
24d1	seed the reaction sprite attribute
24d6	clear the reaction object column
24d9	clear the reaction object row
24dc	idle - no reaction armed
24df	clear the reaction step timer
24e3	reset the laser/scroll step to rest
24e8	set the reaction step period
24ed	seed a companion control byte
24f0	hand off to the dig-object seeding chain
24f3	is a goal/pit crossing active
24f7	crossing owns the frame
24f9	is an armed dig object present
24fd	neither active - run the laser/reaction
2501	force the rest sprite
2504	publish the sprite record
2507	read the horizontal-scroll step
250c	a scroll in progress - advance it
250f	read the edge-collision flag
2514	edge collision - maybe start a scroll
2517	read the reaction timer
251c	cue the reaction sound as the timer passes 24
251f	read the active reaction phase
2523	phase 1 - dig left
2526	phase 2 - dig right
252a	phase 3 - dig down
252e	phase 4 - dig up
2531	idle - the edge-collision arm
2536	phase-1 dig-left animating sprite
253d	tick the phase timer
2540	still animating - slide the object
2544	settle to the rest sprite
2547	point at the actor's map cell
254b	read the first resolved tile
254f	skip if no first tile
2551	write the resolved tile into the cell
2554	read the second resolved tile
2558	skip if no second tile
255a	write the second tile into the next cell
255f	publish the dig-left facing code
2562	spawn the dug entity
2567	end the reaction
256a	publish the sprite record
256d	track the object Y
2570	offset eight pixels left
2572	place the reaction object column
2578	set the reaction object row
257f	advance the 3-bit animation counter
2584	publish the sprite record
2589	phase-2 dig-right animating sprite
2590	tick the phase timer
2593	still animating - slide the object
2597	end the reaction
259c	settle to the rest sprite
259f	point at the actor's map cell
25a3	read the first resolved tile
25a9	write the resolved tile into the cell
25ac	read the second resolved tile
25b2	write the second tile into the next cell
25b7	publish the dig-right facing code
25ba	spawn the dug entity
25bd	publish the sprite record
25c0	track the object Y
25c3	offset eight pixels right
25c5	place the reaction object column
25cb	set the reaction object row
25d2	advance the 3-bit animation counter
25d7	publish the sprite record
25dc	phase-3 dig-down animating sprite
25e3	tick the phase timer
25e6	still animating - slide the object
25ea	end the reaction
25ef	settle to the rest sprite
25f2	point at the actor's map cell
25f6	read the first resolved tile
25fc	write the resolved tile into the cell
25ff	read the second resolved tile
2605	write the second tile into the next cell
260a	publish the dig-down facing code
260d	publish the record - phase 3 spawns nothing
260f	track the object Y
2612	place the reaction object column
2618	offset eight pixels down
261a	set the reaction object row
2621	advance the 3-bit animation counter
2626	publish the sprite record
262a	phase-4 dig-up animating sprite
2631	tick the phase timer
2634	still animating - slide the object
2638	settle to the rest sprite
263b	point at the actor's map cell
263f	read the first resolved tile
2645	write the resolved tile into the cell
2648	read the second resolved tile
264e	write the second tile into the cell before it
2653	publish the dig-up facing code
2656	spawn the dug entity
265b	end the reaction
265e	publish the sprite record
2660	track the object Y
2663	place the reaction object column
2669	offset eight pixels up
266b	set the reaction object row
2672	advance the 3-bit animation counter
2677	point at the reaction object's sprite slot
267a	load the sprite coordinate bias
2681	subtract bias for the leading record byte
2682	write the leading byte into the record
2684	read the reaction sprite code
2687	write the sprite code into the record
2689	read the reaction attribute
268c	write the attribute into the record
268e	read the reaction object row
2691	add bias for the trailing record byte
2692	write the trailing byte into the record
2693	hand the frame to the dig-object driver
2696	is the player active
269a	player inactive - hand to the dig-object driver
269c	read the board-end phase
26a0	board ending - hand off
26a2	read the goal-tile latch
26a6	goal latched - hand off
26a8	read the debounced input
26ac	read the scroll step
26b0	no scroll set - maybe start one
26b2	dig button still held
26b4	held - leave the scroll mode as is
26b8	clear the scroll mode
26bb	hand the frame to the dig-object driver
26be	dig button held
26c0	not held - nothing to start
26c2	leftward scroll step
26c4	read the object facing
26c9	dig-left facing - seed a left scroll
26cd	dig-left facing - seed a left scroll
26cf	rightward scroll step
26d3	dig-right facing - seed a right scroll
26d7	not scroll-capable - hand off
26da	latch the horizontal scroll step
26dd	cue the scroll sound
26e2	reset the object attribute
26e7	the scroll-seeding sprite
26ea	read the object Y
26ed	place the object at the tracked column
26fa	invert into the window row 0 to 31
26fd	read the object X
2700	set the object row
2715	store the sub-tile column phase
2725	combine row and column into the window offset
2726	load the tilemap base
2729	resolve the tilemap window cell
272a	store the scroll window pointer
272d	read the scroll step
2731	one tilemap row down
2734	scroll direction bit
2738	one tilemap row up
273e	slide the object by the step
273f	store the object column
2742	load the scroll window pointer
2745	move the window one row along
2746	store the window pointer
2749	point at the window cell
274d	read the sub-tile phase
2751	past the mid-column seam
2753	sample the tile at the window cell
2758	past the seam - sample the neighbour cell
275d	point at the stop-tile table
2760	index this sub-column's stop-tile list
2764	scan the 32-entry stop-tile list for the tile
2766	no stop tile hit - publish the record
276b	reached a wall - park the object
276f	end the scroll
2774	settle to the rest sprite
2777	publish the sprite record
287c	set the dig-object carving-phase state code
2881	resting hazard type = arrow
2886	clear the captured target column
2889	clear the captured target row
288c	clear the dig-object timer
288f	idle - a fresh spawn is permitted
2892	clear the collision state
2895	clear the dig-object sub-type
2898	destination of the column-position table
289b	ROM source of the column-position table
289e	24 bytes to copy
28a1	copy the column-position ramp table into the block
28a5	set the table header / count byte
28a8	hand off to the round parameter chain
28ab	point at the actor's map cell
28af	save the cell pointer for the commit
28b3	default entity height lift
28b5	default sub-type
28b7	read the tile before the cell
28ba	read the tile at the cell
28bf	is the cell the fill tile
28c0	non-fill cell - the channel-cap branch
28c4	neighbour opens the channel
28c5	channel tile - check two cells back
28c9	neighbour opens the channel
28ca	channel tile - check two cells back
28ce	neighbour is the cap tile
28cf	unrecognised pair - do nothing
28d3	not the fill cell - do nothing
28d4	taller entity lift
28d6	sub-type 1
28d7	keep the fill sprite id
28d9	read two cells back
28dc	does it also open the channel
28de	no - sub-type stays 0
28e0	sub-type 2
28e4	shorter entity lift
28e8	is the cell the channel-cap tile
28e9	unrecognised - do nothing
28ec	neighbour opens the channel
28ef	crystal-cap sprite id
28f1	stage this sprite id
28f5	neighbour is the jewel tile
28f6	stage the jewel sprite id
28f8	default fill sprite id
28fa	stage the entity sprite id
28fe	stage the entity sub-type
2901	read the reaction object column
2904	column a few pixels left of the object
2906	stage the placement column
290c	the 4th reaction phase
290e	read the object X
2913	one-pixel row bias during the 4th phase
2916	snap the row to the 8-pixel grid
2918	lift it for the entity height
2919	stage the placement row
291c	read the reaction period byte
291f	double it
2921	stage the entity attribute
2924	read the spawn counter
2928	bump the spawn counter
292c	the idle pass commits the entity
2930	later passes just keep the dig timer armed
2936	arm the dig object into its carving phase
293b	set the entity's arrow-type attribute
293e	reload the saved tilemap cell as the carve cursor
2942	publish it as the live carve cursor
2946	read the staged dig X
2949	commit the staged dig X into the record
294c	mirror the target dig X
294f	read the staged dig Y
2952	commit the staged dig Y into the record
2955	read the staged dig timer
2958	commit the initial carve countdown
295b	capture the tile just before the cursor
295e	read the staged sprite id
2961	stamp the entity's sprite into that cell
2966	blank the cursor cell with the fill tile
296a	captured tile a seam wall?
296c	seam wall -> defer the patch to the sub-type
296e	seam neighbor?
2970	seam -> defer the patch to the sub-type
2972	seam neighbor?
2974	seam -> defer the patch to the sub-type
2976	below the dig-channel band?
2978	below the band -> leave the tile as-is
2979	above the dig-channel band?
297b	above the band -> leave the tile as-is
297c	index into the channel remap table
2981	channel remap table base
2985	look up the joined-channel tile
2986	rewrite the neighbor so the dug channel joins
298a	read the entity sub-type
298e	sub-type 0 -> leave the cell two back alone
298f	sub-type 2?
2991	other sub-type -> remap the cell two back
2995	sub-type 2 -> re-arm the carve countdown
2998	prepare the fill tile
299c	read the tile two cells back
299f	index into the channel remap table
29a4	channel remap table base
29a8	look up the joined-channel tile
29a9	write the patched tile two cells back
29af	clear the movement-block flag for this frame
29b2	clear the right carve-seam flag
29b5	clear the left carve-seam flag
29b8	read the treasure-collected latch
29bc	no treasure yet -> skip the spawn/capture gate
29be	read the prize gate
29c2	prize gate closed -> skip
29c4	read the active-hazard count
29c8	nothing spawning -> start the next queued spawn
29cb	read the hazard state
29d0	not mid-carve -> hand to the capture handler
29d3	read the active-hazard count
29d7	none active -> per-frame background update
29da	a freshly staged target?
29dc	not a fresh target -> run the carve countdown
29e0	read player X
29e4	align the staged target Y against player X
29ea	rows don't align -> no overlap
29ec	read player Y
29f0	read the staged target X
29f3	align the band to an even pixel
29f6	player left of the target box -> no overlap
29fb	player past the target box -> no overlap
29fd	mark overlap with the staged target box
2a00	publish the target-overlap flag
2a03	read the carve countdown
2a07	idle -> probe / carve straight away
2a0a	tick the carve countdown down
2a0e	still running -> step the dig animation
2a10	countdown expired: read hazard X
2a14	pull hazard X back one
2a17	read the dig-collision state
2a1b	not armed -> probe / carve
2a1e	armed: read hazard Y
2a23	advance hazard Y to the next dig column
2a26	request the column-complete sound
2a2b	set the object to its done sprite frame
2a2e	publish the object's sprite record
2a33	clear the active-hazard count
2a38	hold the object for the transition time
2a3b	read the entity sub-type
2a40	ordinary sub-type -> publish the record
2a43	sub-type 2: load the object's display cell
2a47	cap the cell above with the wall tile
2a4b	blank the next cell up
2a4f	publish the sprite record
2a52	every 8th tick -> retreat hazard X (dig up)
2a56	mid-phase tick?
2a58	mid-phase tick -> no dig-row move
2a5e	advance hazard X (dig-down step)
2a61	digging-down sprite frame
2a69	retreat hazard X (dig-up step)
2a6c	digging-up sprite frame
2a6e	read the dig-collision state
2a72	not armed -> just re-check overlap
2a75	publish the step's dig sprite frame
2a78	read the entity sub-type
2a7d	ordinary sub-type -> re-check overlap
2a7f	sub-type 2: load the object's display cell
2a83	cap the cell above with the wall tile
2a87	read the current overlap flag
2a8b	read player X
2a8f	test player X against the hazard box
2a95	rows don't align -> keep the flag
2a97	read player Y
2a9b	read hazard X
2a9e	align the band to an even pixel
2aa1	player left of the hazard box -> keep the flag
2aa6	player past the hazard box -> keep the flag
2aa8	mark overlap with the hazard box
2aab	publish the overlap flag
2aae	publish the object's sprite record
2ab1	read the dig-collision state
2ab5	already armed -> skip the capture probe
2ab7	read player X
2abb	test player X against the carve box near edge
2ac1	player above the carve box -> skip
2ac6	player below the carve box -> skip
2ac8	read player Y
2acc	test player Y against the carve box
2ad2	player left of the carve box -> skip
2ad7	player right of the carve box -> skip
2adb	snap the player onto the carve box edge
2ae0	arm the dig object (collision captured)
2ae3	re-check overlap and publish
2ae6	read player X
2aea	probe the new dig cell against the player row
2af0	above the player's row -> carve now
2af4	wrapped past the row band -> carve now
2afb	snap to the player's tile-column boundary
2afe	probe one cell before the dig X
2b03	new cell butts the player's right edge
2b08	no seam against the player -> carve
2b0c	raise the left carve-seam flag
2b13	raise the right carve-seam flag
2b16	read hazard X
2b23	fold hazard X into the map row
2b2b	advance hazard Y one dig step
2b31	fold hazard Y into the map column
2b45	combine the row and column offsets
2b46	tilemap base
2b49	form the carve cell pointer
2b4a	store as the live carve cursor
2b51	wall tile the carve will stamp
2b53	read the tile ahead of the carve cell
2b58	already-solid tile -> stamp the wall
2b5c	already-solid tile -> stamp the wall
2b60	already carved wall -> re-stamp the wall
2b64	solid seam tile -> stamp the wall
2b68	not a channel edge -> test the diggable band
2b6a	sub-column faces the channel?
2b6c	faces in -> rewrite the channel edge to wall
2b70	below the diggable band -> just publish
2b74	above the diggable band -> just publish
2b76	index the tile within the diggable band
2b7a	scale the band index by 8 rows
2b84	sub-column within the cell
2b88	dig-channel remap table
2b8c	look up the patched tile
2b8f	remap present -> apply it
2b94	far sub-column?
2b96	not the far sub-column -> just publish
2b9a	far sub-column -> blank the tile ahead
2b9d	publish the record
2ba2	first sub-column -> stamp the wall
2ba5	rewrite the tile ahead to the remapped tile
2ba8	channel-edge sprite
2bac	wall sprite
2bae	stamp the carved sprite into the cell
2bb1	request the carve sound
2bb4	read the active-hazard count
2bb8	one entity of the run committed
2bbb	more pending -> commit the next entity
2bc0	last entity -> reset hazard X
2bc5	mark the object done
2bc8	read the entity sub-type
2bcd	ordinary sub-type -> publish the record
2bcf	sub-type 2 -> cap the neighbor cell with wall
2bd3	the falling-hazard sprite slot
2bd6	read the cabinet coordinate bias
2bda	read hazard X
2bde	write the leading coordinate (bias removed)
2be0	read the hazard state (sprite shape)
2be3	write the sprite shape from the hazard state
2be5	read the hazard type (color)
2be8	write the color/attribute from the hazard type
2bea	read hazard Y
2bee	write the trailing coordinate (bias added)
2bef	continue into the per-frame background update
2bf2	base of the 24-slot pending drop queue
2bf5	24 slots to scan
2bf7	read a queue slot
2bf9	occupied slot -> spawn a queued object
2bfc	scan the next slot
2bfe	queue empty -> clear the spawn-active flag
2c01	continue into the per-frame background update
2c06	raise the spawn-active flag
2c09	play the spawn sound
2c0e	set the hazard's spawn-phase state
2c13	set the hazard color to rock
2c19	seed the hazard lifetime timer
2c1c	draw the next random value
2c1f	keep the low 5 bits (0..31)
2c23	reject values 24..31 and redraw
2c29	drop-queue base
2c2d	read the drawn queue slot
2c2f	empty slot -> redraw
2c31	hold the slot's stored value
2c33	right-half column?
2c35	right-half column -> use it directly
2c39	step to the paired right-half slot
2c3c	paired slot also queued -> switch to it
2c41	back to the left-half slot
2c44	take the paired slot value
2c48	select the paired right-half column
2c4b	dequeue the chosen column
2c4f	set the hazard X coordinate
2c53	left-half column?
2c57	left-half -> low column-base coordinate
2c59	right-half -> high column-base coordinate
2c5b	set the hazard Y coordinate
2c69	fold hazard X into the map row
2c77	fold hazard Y into the map column
2c85	combine the row and column offsets
2c86	tilemap base
2c89	form the tilemap cell pointer
2c8f	offset to the spawn cell
2c90	paint the falling-hazard tile into the maze
2c93	read player X
2c97	test the cell row against player X
2c9d	rows don't align -> no overlap
2c9f	read player Y
2ca3	read the cell's dig X
2ca7	cell not left of the player -> no overlap
2cac	player beyond the 8px band -> no overlap
2cae	flag the cell as sitting on the player
2cb1	publish the overlap flag
2cb4	build the cell's sprite record
2cb9	clear the overlap gate for this tick
2cbc	read the target countdown
2cc1	at the reload sentinel -> stamp the ZONK glyph
2cc5	tick the target countdown down
2cc8	still running -> refresh the overlap record
2ccd	re-arm the countdown for next frame
2cd0	read the captured flag
2cd4	already captured -> advance the target
2cd6	read player X
2cda	test player X against the capture box
2ce0	player short of the capture box -> advance
2ce5	player past the capture box -> advance
2ce7	read player Y
2ceb	test player Y against the capture band
2cf1	player left of the band -> advance target
2cf6	player right of the band -> advance target
2cf8	snap the player onto the target's near edge
2cfd	mark the target captured
2d00	play the capture sound
2d03	build the target's sprite record
2d06	read the target's cross-axis X
2d11	fold hazard X into the map row
2d19	advance the target one step along its axis
2d24	fold the stepped axis into the map column
2d32	combine the row and column offsets
2d33	tilemap base
2d36	form the target's cell pointer
2d37	store as the live carve cursor
2d3e	read the tile a step ahead of the cell
2d43	solid ground -> embed the target here
2d47	solid ground -> embed the target here
2d4b	not solid ground -> keep going and re-stage
2d4e	arrival cue as the dig target lands on terrain
2d53	stamp the settled-target wall tile one cell ahead
2d58	reopen the spawn gate so a fresh target may seed
2d5b	clear the landed target X
2d60	mark the target settled/done
2d65	set the settled target fixed color
2d68	build its sprite record and continue the frame
2d6b	take the object display cell to stamp the ZONK glyph
2d71	stamp the bottom glyph tile down the column
2d76	stamp the next glyph tile up the column
2d7b	stamp the middle glyph tile
2d80	stamp a glyph tile one row up
2d85	stamp the top glyph tile of the ZONK column
2d88	reload the cell to paint the glyph color column
2d8b	offset down to the color map below the tilemap
2d8e	offset up to the glyph column top cell
2d93	one map-row stride (32 cells)
2d96	red color value for the glyph
2d98	five color cells to paint
2d9a	paint one glyph color cell red
2d9b	step down one row
2d9c	loop the five-cell color column
2da0	clear the per-event treasure latch
2da5	arm the board-transition timer (180 frames)
2da8	continue into the background update
2f31	seed the chamber creature start frame
2f36	seed the creature start X
2f3b	seed the creature start fall-Y
2f40	seed the creature color
2f45	seed the bounce velocity (rightward)
2f4a	seed the fall step
2f4f	seed the sprite-flip phase clock
2f52	seed the Pit floor-reveal gate
2f57	clear the goal-zone latch
2f5c	seed the floor-reveal table cursor
2f5f	read the level/difficulty counter
2f63	cap the level at 4
2f67	hold at the ceiling of 4
2f69	derive the reveal period, shorter at higher levels
2f6b	store the floor-reveal period
2f6e	continue to seed the enemy records
2f71	check the goal-zone latch
2f75	goal not reached yet: skip the floor reveal
2f78	is the player crossing the Pit?
2f7c	not crossing: skip the reveal sound
2f7e	read the player column
2f81	is the player resting on the goal row?
2f83	not on the goal row: skip the sound
2f85	cue the floor-reveal sound
2f88	read the floor-reveal gate
2f8b	tick the reveal gate down
2f8f	not a reveal frame: on to the animation clock
2f91	reload the gate from the reveal period
2f97	read the pattern-table cursor
2f9a	step the cursor back one six-tile column
2f9c	cursor off the table start: reveal done, draw nothing
2f9e	store the stepped cursor
2fa4	base of the terrain tile-pattern table
2fa7	point at this column six tiles
2fa8	stash the pattern pointer
2faf	destination: the column bottom video cell
2fb2	step one tile-row up the column
2fb5	six tiles to stamp
2fb7	read the next terrain tile from the pattern
2fba	stamp it into the video column
2fbb	move up one tile-row
2fbc	advance the pattern read pointer
2fbe	loop the six-tile column strip
2fc0	read the creature sprite-flip phase clock
2fc3	tick the phase countdown
2fc7	still running: go to the position step
2fcb	reload the phase clock to eight
2fce	read the current flip tile
2fd4	is the tile the first of the two frames?
2fd5	commit the chosen chamber-creature flip tile, then ΓÇª
2fd7	flip to the other creature frame
2fd9	commit the chosen creature frame
2fdc	into the position step
2fde	act only on every 4th frame
2fe0	off-beat frame: just republish the sprite
2fe3	read the bounce velocity
2fe7	read the creature X
2fea	step X by the bounce velocity
2fee	reached the right wall?
2ff2	reverse to leftward
2ff6	below the left wall?
2ffa	reverse to rightward
2ffc	store the bounce velocity
2fff	read the fall step
3002	accelerate the fall
3007	read the creature fall-Y
300a	drop it by the accelerating step
300e	reached the floor?
3014	clamp the creature at the floor
3017	roll a fresh random fall step
301a	force a small upward restart step
301d	store the new fall step
3020	read the creature color
3023	advance the color
3024	hold the priority bit clear
3026	store the creature color
3029	point at the creature sprite slot
302c	read the cabinet coordinate bias
3030	read the creature X
3033	make X screen-relative
3034	publish sprite X
3036	read the creature frame
3039	publish sprite tile
303b	read the creature color
303e	publish sprite color
3040	read the creature fall-Y
3043	make Y screen-relative
3044	publish sprite Y
3045	continue into the enemy pass
30e0	seed enemy 1 sprite
30e5	seed enemy 1 start X
30ea	seed enemy 1 start Y
30ef	seed enemy 1 color
30f4	set enemy 1 active
30f7	seed enemy 1 action timer
30fc	seed enemy 1 target column
30ff	read the level/difficulty counter
3102	keep the two speed-selector bits
3107	derive enemy speed (7,5,3,1 as level climbs)
3108	set enemy 1 move period
310b	set enemy 2 move period (same as enemy 1)
3110	seed enemy 2 sprite
3115	seed enemy 2 color
311a	seed enemy 2 start X
311d	set enemy 2 dormant
3122	seed enemy 2 action timer
3127	seed enemy 2 target column
312a	continue to seed enemy 3 records
312d	read the board-startup ramp
3130	still in the intro?
3132	intro not done: skip both enemy movers
3135	load enemy 1 record
313e	copy enemy 1 into the shared mover block
3140	step and collide enemy 1
314c	copy the stepped result back to enemy 1
314e	point at enemy 1 sprite slot
3157	stage enemy 1 position, tile, color
3159	read the coordinate bias
315f	publish enemy 1 sprite Y
3160	read the game mode
3163	attract demo?
3165	live play: run enemy 2 too
3167	read the startup ramp again
316a	early in the demo?
316c	demo intro: only enemy 1 moves
316f	load enemy 2 record
3178	copy enemy 2 into the shared mover block
317a	step and collide enemy 2
3186	copy the stepped result back to enemy 2
3188	point at enemy 2 sprite slot
3191	stage enemy 2 position, tile, color
3193	read the coordinate bias
3199	publish enemy 2 sprite Y
319a	continue into the enemy-3 / ship pass
319d	read the mover target column
31a1	read the mover locked column
31a4	already at its target column?
31a5	arrived: just tick the linger timer
31a8	read the mover state byte
31ac	negative state: dormant handling
31af	positive state: run the active step
31b1	zero state: read the respawn delay
31b4	tick the respawn delay down
31b8	still waiting to respawn: nothing this frame
31bb	set the mover active again
31be	re-arm its action timer
31c3	drop the mover back at its start X
31c8	put it back on the top row
31cd	reset enemy 1 record X
31d0	is the laser box live?
31d4	no live laser: skip the laser-hit test
31d6	read the mover X
31da	read the laser box X
31dd	box leading edge
31e0	mover beyond the laser box: no hit
31e2	box trailing edge
31e5	mover before the box: no hit
31e7	read the mover Y
31eb	read the laser box Y
31f1	mover below the box: no hit
31f6	mover above the box: no hit
31f8	laser hit: score the enemy kill
31fd	park the enemy in the death state
3200	run the dormant/death tick
3203	read the mover locked column
3207	column-locked mover: skip the player-catch test
3209	is a dig reaction active?
320d	dig reaction owns the mover: skip the catch test
320f	read the mover X
3213	read the player box (work-Y)
3216	box leading edge
3219	mover beyond the player box: no catch
321b	box trailing edge
321e	mover before the box: no catch
3220	read the mover Y
3224	read the player box (work-X)
322a	mover below the player: no catch
322f	mover above the player: no catch
3234	lock the mover onto the caught column
323a	snap the mover onto the player
3245	arm the catch linger countdown
324a	set the capture-pose sprite
324f	set the player caught pose
3252	cue the capture sound
3255	tick the catch linger (ends in death)
3258	read the mover Y
325b	on the top row?
325d	not top row: check the far edge
3262	target column 4?
3264	read the mover X
3269	resting at the column-4 seam?
326b	off the seam: step across
326e	resting at the seam: nothing to do
326f	near the right edge?
3271	near the right edge: step across
3274	else step down the top row
3277	read the mover X
327a	far-edge column?
327c	not the far edge: decode the cell
327e	read the mover Y
3283	high on the far edge: step down
3286	else step across
3289	read the mover X
328c	center on the cell
3296	row = 31 minus the cell (map is bottom-up)
32aa	shift the low 3 bits into the sub-tile phase
32ac	column = 8-pixel cell of the mover Y
32ae	store the sub-tile phase selector
32bf	tilemap base
32c2	form the probe-cell pointer
32c3	store the probe-cell pointer
32c6	read the target column
32c9	target column 5?
32cb	steer the column-5 probe table
32ce	read the travel direction
32d2	direction 1
32d6	direction 2
32da	direction 3
32dd	direction 0: probe the row-back tile pair
32e0	match: mirror-step
32e3	probe the tile in the current row
32e6	match: step up
32e9	probe the row-ahead tile pair
32ec	match: step across
32ef	else step down
32f2	read the mover X
32f7	on an 8-pixel cell boundary?
32f9	off the boundary: mirror-step
32fc	probe the next tile in the row
32ff	match: step down
3302	probe the row-back tile pair
3305	match: mirror-step
3308	probe the tile in the row
330b	match: step up
330e	else step across
3311	direction 2: probe the row-ahead pair
3314	match: step across
3317	probe the next tile in the row
331a	match: step down
331d	probe the row-back tile pair
3320	match: mirror-step
3323	else step up
3326	read the mover X
332b	on a cell boundary?
332d	off the boundary: step across
3330	direction 3: probe the tile in the row
3333	match: step up
3336	probe the row-ahead pair
3339	match: step across
333c	probe the next tile in the row
333f	match: step down
3342	else mirror-step
3345	column 5: read the travel direction
3349	direction 1
334d	direction 2
3351	direction 3
3354	direction 0: probe the row-ahead pair
3357	match: step across
335a	probe the tile in the row
335d	match: step up
3360	probe the row-back tile pair
3363	match: mirror-step
3366	else step down
3369	read the mover X
336e	on a cell boundary?
3370	off the boundary: mirror-step
3373	probe the tile in the row
3376	match: step up
3379	probe the row-back tile pair
337c	match: mirror-step
337f	probe the next tile in the row
3382	match: step down
3385	else step across
3388	direction 2: probe the row-back pair
338b	match: mirror-step
338e	probe the next tile in the row
3391	match: step down
3394	probe the row-ahead pair
3397	match: step across
339a	else step up
339d	read the mover X
33a2	on a cell boundary?
33a4	off the boundary: step across
33a7	direction 3: probe the next tile in the row
33aa	match: step down
33ad	probe the row-ahead pair
33b0	match: step across
33b3	probe the tile in the row
33b6	match: step up
33b9	else mirror-step
33bc	read the sub-tile phase (row selector)
33c2	point at the probe cell
33c5	read the mover Y
33ca	straddling a cell boundary?
33ce	sample the cell one step back (the one entered)
33cf	read the tile at the probe cell
33d0	base of the phase-keyed probe table
33d3	select this phase 32-tile row
33d4	scan 32 tiles
33d7	is the probe tile listed in the row?
33d9	return the found/not-found result
33da	read the sub-tile phase
33dd	select table A phase row (phase+32)
33e2	point at the probe cell
33e5	offset one map row back
33e8	point one row back
33e9	stash the one-row-back cell
33ec	read the adjacent tile one row back
33ed	base of table A
33f0	select table A phase row
33f1	scan 32 tiles
33f4	is that tile in table A row?
33f6	no match: report no travel this way
33f7	read the sub-tile phase again
33fb	phase 0: the table-A hit is final
33fc	select table B phase row (phase-32)
33ff	reload the stashed one-row-back cell
3403	read the following tile
3406	base of table B
3409	select table B phase row
340a	scan 32 tiles
340d	is the following tile in table B row?
340f	return whether the pair matched
3410	read the mover's sub-tile phase (which row to scan)
3416	load the enemy's current display-cell pointer
3419	point one cell ahead to the neighbor tile
341a	read the neighbor tile code as the search key
341b	base of the valid-tile table
341e	offset to this phase's 32-entry row
341f	scan up to 32 entries
3422	search the row for the neighbor tile
3424	report found/not-found so the mover may step or block
3425	read the mover's sub-tile phase
3428	shift to the first table's row for this phase
342d	the enemy's current cell pointer
3433	advance the pointer one memory-row ahead
3434	stash the advanced pointer for the second probe
3437	read the tile one row ahead
3438	base of the first valid-tile table
343b	into this phase's row
343c	does the row-ahead tile belong to this set?
343e	no match: a step this way is blocked
343f	reread the sub-tile phase
3443	phase 0: accept the first match, done
3444	shift the phase the other way for the second table
3447	reload the advanced cell pointer
344b	read the tile beside the row-ahead cell
344e	base of the second valid-tile table
3451	into its row
3455	also require that tile in the second set
3457	report the combined allow/block result
3458	read the enemy-catch hold countdown
345b	tick it down
345f	on expiry, lose a life (enemy-contact death)
3462	otherwise act only every 4th step
3465	read the catch sprite
3468	flip its frame/mirror bit
346d	read the actor facing
3470	flip its facing bit too
3475	blink the catch sprite while the countdown runs
3476	step vector for the up preset
3479	direction index 0
347b	run the shared mover step
347d	step vector for direction 1
3480	direction index 1
3482	run the shared mover step
3484	step vector for the down preset
3487	direction index 2
3489	run the shared mover step
348b	step vector for direction 3
348e	direction index 3
3490	tick the enemy's per-step move counter
3493	count it down
3497	still counting: no step this frame
3499	reload the move counter from the enemy's period
34a0	publish this preset's travel direction
34a3	does this preset move the horizontal axis?
34a5	no horizontal step: jump to the vertical step
34a7	the enemy's horizontal position
34aa	step it one pixel
34ae	derive the walk-frame index from the low bits
34b4	walk frame 0
34ba	walk frame 1
34c0	walk frame 2
34c6	walk frame 3
34c9	moving left or right?
34cd	mirror the walk sprite for the other direction
34cf	store the chosen walk-frame sprite
34d2	the enemy's vertical position
34d5	step it by the preset's vertical delta
34d6	store the new vertical position
34da	read the free-running tick counter
34dd	bump it
34e1	on the 256-wrap, reseed cadence and re-arm state
34e3	otherwise act only every 4th tick
34e6	read the slow secondary counter
34e9	advance it
34ea	holding its bit 3 clear
34ec	store the secondary counter
34f0	draw a fresh random value
34f3	force it into the upper half (128..255)
34f5	seed the enemy's cadence/animation byte
34f8	re-arm the actor state to its restart value
34fa	store the re-armed state
36fe	primary body start tile
3700	seed the primary tile
3705	primary start column
370a	primary start row (top of the lane)
370f	primary paired-display byte
3714	no horizontal drift
3719	step down one per beat
371e	arm the cadence timer
3723	drop back to the un-spawned phase
3728	twin body start tile
372d	twin start column (primary + 16)
3732	twin start row
3737	twin paired-display byte
373c	twin move vector low byte
373f	twin move vector high byte
3744	arm the twin cadence timer
3748	read the board-end/spawn phase
374c	still mid-spawn: hand to the spawn handler
374f	read the board-startup phase counter
3754	phase 10+: run the live enemy-3 mover
3759	phases 0-2: run the inline march below
375d	phases 3-5: seed the actor on its first live frame
3761	phases 6-8: rebuild the actor at the edge
3764	phase 9: spawn the twin figure
3767	read the actor-active flag
376b	already present: skip the one-shot seed
376f	no vertical drift
3773	march one cell left each beat
3776	mark the actor present
377b	park the actor's start cell
377e	read the step vector low byte
3782	and the high byte
3786	tick the cadence timer
3789	count it down
378d	still counting: skip the walk-frame flip
3791	reload the cadence timer
3794	read the current walk tile
379a	toggle the walk tile to its other frame
379f	store the walk tile
37a2	twin shows the paired frame
37aa	advance only on every 4th tick
37ae	read the actor's X
37b3	hold until past the left margin
37b5	march the actor along X
37bb	place the twin 16 cells ahead
37be	read the actor's Y
37c3	stop descending once at the floor
37c5	descend the actor one row
37c9	mirror the row into the twin
37cc	stage the two sprite records
37cf	read the board-end/spawn phase
37d3	already alive: just animate this frame
37d7	start row 22 for spawn sub-phase 2...
37db	...otherwise start row 23
37dc	set the actor's start row
37df	twin mirrors the row
37e4	mark the actor live
37e7	play the ship-arrival spawn sound
37ec	park the primary at its start column
37f1	twin trailing 16 columns to the right
37f6	primary spawn tile
37fb	twin spawn tile
3800	arm the cadence timer
3805	primary paired-display byte
3808	twin paired-display byte
380b	figure anchor cell in the tilemap
380f	matching cell in color memory
3813	figure color
3815	figure tile
3817	stamp the opening 2x4 figure, growing upward
3847	stage the two sprite records
384a	tick the ship's cadence timer
384d	count it down
3851	still counting: skip the walk-tile flip
3855	reload the cadence timer
3858	read the current walk tile
385e	toggle the walk tile to its other frame
3863	store the walk tile
3866	twin shows the paired frame
386e	move only every 4th tick, else just redraw
3870	stage the current actor's two hardware sprite ΓÇª
3873	read the ship's Y
3878	below the travel row: go descend
387a	read the ship's X
387f	not yet at the far column: keep marching right
3884	at the travel row and far column: it has landed
388a	clear the arrival flag
3891	arm the level-advance transition
3894	build the deferral sprite record before landing
389b	above the floor: descend one row
389d	read the landing hold timer
38a1	hold still running: keep waiting
38a4	re-arm the 120-frame landing hold
38a9	drop the ship to its idle tile
38ac	twin idle tile too
38af	stage the sprite records
38b3	step the ship down one row
38b6	mirror into the twin
38b9	stage the sprite records
38bd	step the ship right one column
38c2	twin trails 16 columns
38c5	stage the sprite records
38c8	read the actor's X
38cd	still high in the field: keep it moving
38d2	ran off the edge: park X back at the start edge
38d7	twin trails 16 ahead
38dc	reset the primary row
38df	twin row too
38e4	twin tile
38e9	primary tile
38ee	no horizontal drift
38f3	step down one per beat
38f6	arm the cadence timer
38fb	primary paired-display byte
38fe	twin paired-display byte
3901	figure anchor cell in the tilemap
3905	matching cell in color memory
3909	figure color
390b	first figure tile
390d	re-stamp the eight-cell figure, the tile advancing each cell
3944	done rebuilding at the edge
3945	tick the period-8 cadence timer
3948	count it down
394c	still counting: run the phase body
3950	reload the cadence timer to 8
3953	run the phase body
3968	read the cadence timer
396d	act only every 4th tick, else just redraw
3970	read the actor's coordinate
3975	already at rest below the limit: nothing to do
3978	ease the coordinate down one
397e	twin trails a constant 16
3981	stage the sprite records
3984	read the spawn-request byte
3988	nothing pending: return without spawning
398b	consume the spawn request
398e	twin mirror too
3991	figure anchor cell in the tilemap
3995	matching cell in color memory
3999	figure color
399b	first figure tile
399d	stamp the eight-tile figure, the tile advancing each cell
39d6	seed the primary tile
39d9	twin tile
39de	primary start column
39e1	twin start column
39e4	primary state byte
39e7	twin state byte
39ea	primary sub-state
39ed	twin sub-state
39f2	arm the primary ~3-second countdown
39f5	twin countdown too
39fa	primary per-record constant
39fe	twin per-record constant (one higher)
3a01	read the level counter
3a04	derive a level-staggered start phase
3a0a	primary start phase
3a0d	twin start phase
3a10	stage the sprite records
3a13	point at the primary enemy-3 record
3a1c	copy it into the mover work block
3a1e	step and collision-check enemy-3 (shootable)
3a2a	copy the stepped record back
3a2c	read the diamond-collected latch (twin gate)
3a30	no diamond yet: skip the twin, go stage sprites
3a3c	copy the twin record into the work block
3a3e	step and collision-check the twin
3a4a	copy the twin record back
3a4c	destination: enemy-3 sprite slot
3a4f	primary record start
3a55	copy the first three record bytes verbatim
3a57	read the shared vertical sprite offset
3a5b	the record's Y
3a5d	add the offset and store the sprite Y
3a5f	destination: enemy-3 twin sprite slot
3a62	twin record start
3a68	copy the twin's three bytes verbatim
3a6b	the twin's Y
3a6d	add the offset and store the twin sprite Y
3a6f	blank the screen and lay the variant-0 board
3a72	draw the left furniture column
3a75	repaint the score readout
3a7c	color column 1 in color 2
3a7f	paint the credits text panel
3a82	paint the game-over text strip
3a85	paint the copyright line
3a88	paint the best-scores-today label
3a8b	draw the right edge column
3a8e	write into video RAM (tilemap)
3a92	stamp the first marker cell
3a98	target column 12
3a9d	target row 13
3aa0	resolve the cell offset
3aa3	set the tile write cursors
3aa8	run of 6 marker glyphs
3aab	marker glyph-run table
3aaf	copy the marker label down the column
3ab6	color column 12 in color 7
3ab9	write into video RAM (tilemap)
3abd	read the coins-per-credit A setting
3ac0	show its digit tile
3ac5	target column 14
3aca	target row 12
3acd	resolve the cell offset
3ad0	set the tile write cursors
3ad3	reread the coins-per-credit A count
3ad7	zero count uses the singular label
3ad9	nonzero: plural label, run 7
3ae1	singular label, run 9
3ae7	set the label run length
3aea	copy the chosen label down the column
3aed	reread the count
3af1	count exactly one?
3af3	write into video RAM (tilemap)
3af7	patch the cell above to the singular glyph
3aff	color column 14 in color 7
3b02	write into video RAM (tilemap)
3b06	stamp the second marker cell
3b0c	target column 18
3b11	target row 12
3b14	resolve the cell offset
3b17	set the tile write cursors
3b1c	run of 7 marker glyphs
3b1f	second marker glyph-run table
3b23	copy the second marker label
3b2a	color column 18 in color 3
3b2d	write into video RAM (tilemap)
3b31	read the coins-per-credit B setting
3b34	show its digit tile
3b39	target column 20
3b3e	target row 12
3b41	resolve the cell offset
3b44	set the tile write cursors
3b47	reread the coins-per-credit B count
3b4b	zero count uses the singular label
3b4d	nonzero: plural label, run 7
3b55	singular label, run 9
3b5b	set the label run length
3b5e	copy the chosen label down the column
3b65	color column 20 in color 3
3b6a	hold the setup screen for 30 passes
3b6f	advance the accent band color at column 6
3b74	wait 15 video frames
3b77	read the hold count
3b7b	count the hold down
3b7e	keep going until the hold expires
3b80	setup screen done
3b81	clear the screen to the neutral background
3b86	wait one frame for the blank to settle
3b89	aim at the tilemap
3b8c	read the prebuilt full-screen picture from ROM
3b8f	1024 tiles: the whole screen
3b92	stamp the full-screen picture into the tilemap
3b94	aim at color RAM
3b97	one flat color for the whole screen
3b9c	write the flat color into a cell
3b9e	loop across the row
3ba1	repeat until the whole screen is tinted
3ba3	hold count: 160 frames
3ba5	hold the finished screen briefly then return
3baa	let the previous screen settle one frame
3bad	aim at the tilemap
3bb0	read the prebuilt full-screen picture from ROM
3bb3	the whole 1024-tile screen
3bb6	stamp the full-screen picture into the tilemap
3bb8	aim at color RAM
3bbb	flat background color
3bc0	flood a color cell with the background shade
3bc2	loop across the row
3bc5	repeat until the whole screen is tinted
3bcb	paint the first accent color strip
3bd2	paint the second accent color strip
3bd9	paint the third accent color strip
3bdc	draw the setup/credits panel
3bdf	shimmer one column's color a step
3be4	hold 15 frames
3be7	re-read the cabinet dip switches
3bea	loop forever holding this screen
3bec	base bonus tier count of 5
3bee	seed the tier counter
3bf1	read crystals collected this board
3bf4	every crystal grabbed?
3bf6	if not, skip the crystal bonus tier
3bfb	add a tier for a full crystal set
3bfd	store the bumped tier
3c00	read diamonds collected this board
3c03	all three diamonds grabbed?
3c05	if not, skip the treasure bonus tier
3c0a	add a tier for the full treasure
3c0c	store the bumped tier
3c0f	paint the shared panel skeleton
3c14	seat the first text row at column 15
3c19	row 11
3c1c	compute the tilemap offset
3c1f	derive the write cursors
3c24	12 glyphs tall
3c27	read the tier
3c2a	tier 15?
3c2c	yes: use the full-treasure strip
3c2e	tier 10?
3c30	yes: use the all-crystals strip
3c32	otherwise the plain 5000 strip
3c38	the 10000 tier strip
3c3e	the 15000 tier strip
3c42	stamp the first text row
3c47	seat the second text row at column 17
3c4c	row 11
3c4f	turn a
3c52	turn a tile's tilemap offset into its colour-RAM ΓÇª
3c57	12 glyphs tall
3c5a	read the tier
3c5d	tier 15?
3c62	tier 10?
3c67	otherwise the plain 5000 strip
3c6d	the 10000 tier strip
3c73	the 15000 tier strip
3c77	stamp the second text row
3c7e	tint the second row's column
3c83	seat the third text row at column 21
3c88	row 9
3c8b	turn a
3c8e	turn a tile's tilemap offset into its colour-RAM ΓÇª
3c93	15 glyphs tall
3c96	the fixed third label strip
3c9a	stamp the third text row
3ca1	tint the third row's column
3ca4	play one tally sound per pass
3ca7	+10 displayed per pass
3caa	add the bonus increment to the score
3caf	shimmer the top row's color band
3cb4	hold 15 frames
3cb7	read the tier count
3cba	one pass done
3cbb	store the counter
3cbe	loop until the whole bonus is tallied
3cc1	stamp the fixed left edge column
3cc4	repaint both players' score HUD
3cc9	seat the first label run at column 7
3cce	row 9
3cd1	compute the tilemap offset
3cd4	derive the write cursors
3cd9	color attribute for this run
3cde	15 glyphs tall
3ce1	the first label strip
3ce5	stamp the first label run
3ce8	tint the label run
3ced	seat the second run at column 9
3cf2	row 13
3cf5	turn a
3cf8	turn a tile's tilemap offset into its colour-RAM ΓÇª
3cfd	color attribute for this run
3d02	one glyph
3d05	the live player-number glyph
3d09	stamp the player-number indicator
3d0e	seven more cells
3d11	the second label strip
3d15	stamp a capped label beneath it
3d1a	eight cells
3d1d	tint the eight cells
3d22	seat the third run at column 13
3d27	row 9
3d2a	turn a
3d2d	turn a tile's tilemap offset into its colour-RAM ΓÇª
3d32	15 glyphs tall
3d35	the third label strip
3d39	stamp the third label run
3d40	paint a color accent down column 13
3d43	stamp the best-scores label column
3d46	finish with the right edge and playfield column
3d4b	seat the panel at column 1
3d50	row 12
3d53	compute the tilemap offset
3d56	derive the write cursors
3d5b	color attribute for the panel
3d60	one glyph
3d63	the live credit-count glyph
3d67	stamp the credit count
3d6c	eight cells
3d6f	the credit-label strip
3d73	stamp the capped label beneath
3d78	nine cells
3d7b	tint the panel and return
3d7e	read the current color attribute
3d81	advance to the next shade
3d82	keep the palette bit clear
3d84	store the new color
3d87	repaint the column in the new shade
3d8c	seat the text at column 6
3d91	row 12
3d94	compute the tilemap offset
3d97	derive the write cursors
3d9c	color attribute for the text
3da1	nine glyphs tall
3da4	the GAME OVER text strip
3da8	stamp the GAME OVER text
3dab	tint it and return
3dae	read the tile row
3db4	spread the row across 32-cell rows
3dbe	read the tile column
3dc4	offset = row times 32 plus column
3dc5	store the tilemap offset
3dc9	start from the tilemap offset
3dcf	point into color RAM
3dd0	store the color-RAM write cursor
3dd6	point into video RAM
3dd7	store the video-RAM write cursor
3ddb	how many cells to write
3ddf	start at the video-RAM cursor
3de2	step one row down per cell
3de5	load the fixed cap tile for the top cell
3de8	write the cap, then copy the rest of the run
3dea	how many tiles to copy
3dee	start at the video-RAM cursor
3df1	step one row down per tile
3df4	read the next tile from the ROM strip
3df7	write the tile into the column
3df8	move down one row
3df9	step back through the ROM strip
3dfb	loop down the column
3dfd	save the advanced cursor
3e01	start at the color-RAM cursor
3e04	step one row down
3e07	cell count
3e0b	the color attribute to paint
3e0e	paint a color cell
3e0f	move down one row
3e10	loop down the column
3e13	target column
3e14	read the color attribute
3e17	advance to the next shade
3e18	keep the palette bit clear
3e1b	repaint the column in the new shade
3e1d	target column
3e20	top of the color column
3e23	offset to the chosen column
3e25	remember the color attribute
3e28	step one row down
3e2b	28 cells, full height
3e2d	paint a color cell
3e2e	move down one row
3e2f	loop down the full column
4632	point at the live game record
4636	point at player 1's backup slot
463a	whose turn is it?
463e	player 1: use the first backup slot
4640	player 2: use the second backup slot
4642	copy the record into the backup
4644	point at the live game record
4648	point at player 1's saved slot
464c	whose turn is it?
4650	player 1: use the first saved slot
4652	player 2: use the second saved slot
4654	read the saved level
4657	make it the live level
465a	read the saved lives
465d	make it the live lives
4660	read a saved score byte
4663	restore it live
4666	read a saved score byte
4669	restore it live
466c	read the last saved field
466f	restore it live
4673	play the enemy-kill sound
4676	plus 100 displayed
4679	add it to the score
467b	play the crystal pickup sound
467e	plus 1000 displayed
4681	add it to the score
4683	play the diamond pickup sound
4686	plus 2000 displayed
4689	read the game state
468d	only score during play states 1 or 2
468f	if not in play, skip scoring
4691	read the low score pair
4694	add the low increment
4695	keep it decimal
4696	store the low pair
4699	read the high score pair
469c	add the high increment with carry
469d	keep it decimal
469e	store the high pair
46a1	repaint the score digits
46af	which player's score?
46b3	player 2 uses the other column
46b5	player 1's score column
46bb	the other player's score column
46bf	read the low score pair
46c3	ones digit
46c5	stamp the ones digit
46c9	shift down to the tens digit
46d1	stamp the tens digit
46d4	read the high score pair
46da	shift down to the leading digit
46e2	leading digit present?
46e4	blank the leading zero
46e7	stamp the leading digit
46eb	second digit
46ed	shown leading digit means this zero is real
46ef	blank a leading second zero
46f0	stamp the second digit
46f4	the left-edge picture strip in ROM
46f8	bottom of the leftmost tile column
46fb	step up one row per tile
46fe	32 tiles up the column
4700	read the next edge tile
4703	stamp it into the column
4704	move up one row
4707	loop up the whole column
4709	first edge color segment
470f	segment color
4713	tint an edge color cell
4715	loop up the segment
4717	second edge color segment
471c	tint an edge color cell
471e	loop up the segment
4720	third edge color segment
4723	segment color
4727	tint an edge color cell
4729	loop up the segment
472c	remember the active player
4732	select player 1
4735	load player 1's saved state
4738	repaint player 1's score digits
473b	blank the cell above the score
473f	and the cell two rows above
4745	select player 2
4748	load player 2's saved state
474b	repaint player 2's score digits
474e	blank the cell above the score
4752	and the cell two rows above
4757	restore the active player
475a	reload the live player's state
475d	read the game state
4761	one or two players in play?
4763	otherwise draw GAME OVER
4765	draw the in-game player label
476a	draw the GAME OVER label
476d	first HUD color column
4770	step up one row
4773	HUD color
4777	tint a HUD color cell
4779	loop up the column
477b	second HUD color column
4780	tint a HUD color cell
4782	loop up the column
4785	the label picture strip in ROM
4789	top of the target tile column
478c	step up one row per tile
478f	32 tiles
4791	read the next label tile
4794	stamp it into the column
4798	loop up the whole column
479e	tint the label column and return
47a1	the right-edge tile strip staged in work RAM
47a5	bottom of the rightmost tile column
47a8	step up one row per tile
47ab	28 tiles up the column
47ad	read the next edge tile
47b0	stamp it into the column
47b3	move up one row
47b4	loop up the whole column
47ba	base-color the right edge column
47bd	color trim near the bottom
47c6	paint the bottom color band
47ce	jump up to the middle band
47cf	paint the middle color band
47d7	jump up to the upper band
47d8	paint the upper color band
47e3	seat the label at column 1
47e8	row 12
47eb	compute the tilemap offset
47ee	derive the write cursors
47f3	color attribute for the label
47f8	one glyph
47fb	the live player-number glyph
47ff	stamp the player number
4804	seven cells
4807	the PLAYER label strip
480b	stamp the PLAYER label beneath
4810	nine cells
4813	tint the label and return
4818	seat the strip at column 1
481d	row 11
4820	compute the tilemap offset
4823	derive the write cursors
4828	color attribute for the strip
482d	ten cells
4830	the playfield strip in ROM
4834	stamp the playfield strip
4837	tint the strip and return
483c	aim the lives-remaining panel at column 5
483f	read the lives-remaining count
4842	one life left?
4843	if exactly one life, use the alternate label
4847	place the label at row 11
484a	turn row/col into a tilemap offset
484d	derive the colour and video write cursors
4852	set the panel colour attribute
4857	nine glyphs in the label field
485a	point at the lives-label glyph strip
485e	stamp the label down the video column
4863	one more cell for the live value
4866	point at the lives count byte
486a	draw the live lives count below the label
486f	the whole ten-cell run
4872	colour the panel and return
4877	alternate: place the label at row 12
487a	row/col to tilemap offset
487d	derive the write cursors
4882	set the alternate panel colour
4887	eight-glyph label, no value cell
488a	point at the alternate label glyphs
488e	stamp the alternate label
4891	colour the eight-cell run and return
4896	aim the credits panel at column 6
489b	place it at row 10
489e	row/col to tilemap offset
48a1	derive the write cursors
48a6	set the panel colour
48ab	one cell for the live credits value
48ae	point at the credit count byte
48b2	draw the live credits count on top
48b7	eight cells for the CREDIT label
48ba	point at the credits-label glyph strip
48be	stamp the label below the count
48c1	colour the eight label cells and return
48c6	nine-cell column to recolour
48c9	read the current panel colour
48cc	advance the colour one step
48cd	keep the blink bit clear
48cf	save the advanced colour
48d4	aim at column 6
48d9	row 10
48dc	row/col to tilemap offset
48df	derive the write cursors
48e2	repaint the column in the new colour
48e7	aim the GAME OVER label at column 1
48ec	place it at row 12
48ef	row/col to tilemap offset
48f2	derive the write cursors
48f7	colour the label red
48fc	nine glyphs: GAME OVER
48ff	point at the GAME OVER glyphs
4903	stamp GAME OVER down the column
4906	colour the label and return
492a	point at the copyright-line tile strip
492e	bottom cell of the target column
4931	step one text row up each tile
4934	32 tiles down the column
4936	read the next tile code
4939	write it into video RAM
493a	move up one row
493b	advance to the next tile code
493d	loop over all 32 cells
493f	colour code 2
4941	column offset 25
4943	colour the copyright column and return
4b10	clear the interrupt-enable value (off)
4b12	join the latch write with the interrupt disabled
4b14	set the interrupt-enable bit (on)
4b16	write the per-frame interrupt-enable latch
4b1a	read the generator low byte
4b1e	read the generator high byte
4b22	test for an all-zero state
4b23	skip reseed if the state is nonzero
4b25	reseed a dead all-zero generator
4b27	shift the 16-bit value one place
4b2c	form the feedback bit from two low bits
4b33	store the new high byte
4b38	store the new low byte (the random draw)
4b3c	select board-display mode 0xC0
4b3e	enter the shared screen rebuild
4b40	select board-display mode 0x90
4b42	enter the shared screen rebuild
4b44	select mode 0 to blank the whole screen
4b46	record the board-mode / screen colour
4b49	clear sprites and column scroll
4b4c	wipe the tilemap to background
4b4f	flood colour RAM with the board colour
4b52	blank the sprite-staging block and return
4b55	read the cabinet DIP switches
4b59	isolate the two coinage bits
4b5b	test for both coinage bits set
4b5d	branch if not free play
4b5f	both set: free play, zero coin cost
4b64	default coin cost per credit
4b67	check coinage bit 0
4b6b	coin cost variant for bit 0
4b70	check coinage bit 1
4b74	coin cost variant for bit 1
4b77	store the two coin-line costs
4b7c	check the main-loop pacing dip
4b80	faster pacing base
4b82	store the main-loop pacing base
4b87	check the difficulty dip
4b8b	harder: faster step timer
4b8d	store the difficulty step-timer base
4b92	check the flip-invert dip
4b96	flag base-orientation invert
4b97	store the flip-invert flag
4b9d	check the cocktail dip
4ba1	flag flip follows the active player
4ba2	store the cocktail flag
4ba6	read the active player index
4baa	flip for player 2 in cocktail mode
4bab	apply the invert dip
4bac	drive the flip-screen control line
4baf	drive the second flip line
4bb2	double it for the sprite coordinate bias
4bb4	store the flip sprite bias
4bb9	check the starting-lives dip
4bbd	four starting lives
4bbe	store the starting-lives count
4bc1	check the test-screen dip
4bc3	top bit: divert to the colour test screen
4bc7	point at the 32-cell readout strip
4bca	32 cells to blank
4bcc	blank each readout cell
4bcf	loop over the strip
4bd1	point at the three readout records
4bd4	three records to seed
4bd6	write the record's label tiles
4bdf	zero the score low byte
4be2	zero the score high byte
4be5	loop over the three records
4be7	draw the freshly seeded readouts
4bea	six score bytes to clear
4bec	point at the score bytes
4bef	zero each score byte
4bf2	loop over the score
4bf4	ten sound-queue bytes
4bf6	point at the sound queue
4bf9	zero each sound-queue byte
4bfc	loop over the queue
4bff	arm the frame countdown
4c04	enable the per-frame interrupt
4c07	kick the watchdog
4c0a	read the ticking countdown
4c0e	spin until the countdown hits zero
4c11	128 sprite/attribute bytes to clear
4c13	point at sprite/attribute RAM
4c16	zero each sprite/scroll byte
4c19	loop over the block
4c1c	64 staging bytes to clear
4c1e	point at the sprite-staging block
4c21	zero each staging byte
4c24	loop over the block
4c27	four 256-byte pages
4c29	load the background tile code
4c2c	point at the tilemap
4c2f	write the tile into each cell
4c31	fill the page
4c34	advance across all four pages
4c37	four pages
4c39	use the board-mode colour
4c3c	point at colour RAM
4c3f	flood each colour cell
4c41	fill the page
4c44	across all four pages
4c49	pull the sound-enable line low (mute)
4c4f	raise the sound-enable line (unmute)
4c57	request sound effect 2
4c59	append it to the sound queue
4c5b	request the coin-insert sound
4c5d	append one sound request
4c5f	request the game-start sound
4c61	append one sound request
4c63	request sound effect 5
4c65	append one sound request
4c67	request the board-start / advance sound
4c69	append one sound request
4c6b	request the mountain-gone sound
4c6d	append one sound request
4c6f	request the initials-step sound
4c71	append one sound request
4c73	request sound effect 9
4c75	append one sound request
4c77	request sound effect 10
4c79	append one sound request
4c7b	request the Pit floor-reveal sound
4c7d	append one sound request
4c7f	request sound effect 12
4c81	append one sound request
4c83	request the pickup +1 sound
4c85	append one sound request
4c8b	request sound effect 15
4c8d	append one sound request
4c8f	request the crystal-collect flourish
4c91	append one sound request
4c93	request the treasure-capture sound
4c95	append one sound request
4c97	request the jewel-collect flourish
4c99	append one sound request
4c9b	request the dig-descend sound
4c9d	append one sound request
4c9f	request the dig-carve sound
4ca1	append one sound request
4ca3	request sound effect 21 then queue it
4ca5	flag the command pending (set the high bit)
4caa	read the ring write index
4cae	advance to the next of eight slots
4cb1	store the wrapped write index
4cb4	point at the sound ring buffer
4cba	index the free slot
4cbb	drop the command into the slot
4cc1	clear the landed-rank result
4cc4	load the finishing player's score
4cc7	offer it to the high-score table
4cca	first readout's display cell
4ccd	first score record
4cd0	three label tiles
4cd3	copy the label into the readout
4cd5	read the record's score value
4cd8	stage it for the digit unpacker
4cdb	point at the digit cells
4cde	format the score digits
4ce1	second readout's display cell
4ce4	second score record
4ce7	three label tiles
4cea	copy the second label
4cec	read the second score value
4cef	stage it
4cf2	digit cells
4cf5	format the second score
4cf8	third readout's display cell
4cfb	third score record
4cfe	three label tiles
4d01	copy the third label
4d03	read the third score value
4d06	stage it
4d09	digit cells for the third readout
4d0c	read the score high byte
4d10	extract the top digit
4d18	blank a leading-zero top digit
4d1a	write the top digit
4d1d	low nibble of the high byte
4d1f	write the next digit
4d21	read the score low byte
4d25	extract its high nibble
4d2d	write the third digit
4d30	low nibble of the low byte
4d32	write the fourth digit
4d34	append a trailing zero place
4d37	append the second trailing zero
4d3a	read the lowest table entry (rank 3)
4d3d	load the candidate score low byte
4d41	load the candidate score high byte
4d45	compare candidate high vs rank 3
4d46	below rank 3: it does not place
4d47	high bytes equal: break the tie
4d49	beats rank 3
4d4c	tie-break on the low byte
4d4d	equal score does not displace
4d4e	below rank 3: no placement
4d4f	read rank 2's score
4d53	compare candidate vs rank 2 high
4d54	does not beat rank 2: settle at rank 3
4d58	beats rank 2
4d5b	tie-break vs rank 2 low byte
4d5c	does not beat rank 2
4d5e	beats rank 2
4d60	write the score into rank 3
4d66	record it landed at rank 3
4d69	placeholder initials byte
4d6b	point at rank 3's initials
4d6f	blank the first initial
4d72	blank the second initial
4d75	blank the third initial
4d79	push the old rank 2 down to rank 3
4d7c	rank 3 initials destination
4d80	rank 2 initials source
4d84	slide the rank-2 initials down to rank 3
4d96	read rank 1's score
4d9a	compare candidate vs rank 1 high
4d9b	does not beat rank 1: settle at rank 2
4d9f	beats rank 1
4da2	tie-break vs rank 1 low byte
4da5	beats rank 1
4da7	write the score into rank 2
4dad	record it landed at rank 2
4db0	point at rank 2's initials
4db4	blank the initials for the player to type
4dc1	push the old rank 1 down to rank 2
4dc4	rank 1 initials source
4dc8	rank 2 initials destination
4dcc	slide the rank-1 initials down to rank 2
4dde	write the candidate into rank 1 (new best)
4de4	record it landed at rank 1
4de7	point at rank 1's initials
4deb	blank the new top initials for entry
4dfa	reset the phase timer
4dfd	apply the cabinet DIP settings
4e00	blank the whole screen
4e03	draw the shared HUD panel
4e0a	flat colour column 7
4e0f	flat colour column 9
4e16	flat colour column 13
4e1b	aim the rank label at column 15
4e20	row 8
4e23	row/col to tilemap offset
4e26	derive the write cursors
4e2b	18-tile rank label
4e2e	read which rank was earned
4e31	is it the top rank?
4e33	rank 1 label
4e35	is it the second rank?
4e37	rank 2 label
4e39	default rank-3 label strip
4e3f	rank-2 label strip
4e45	rank-1 label strip
4e49	stamp the rank label
4e50	colour the rank-label column
4e55	aim the prompt strip at column 22
4e5a	row 3
4e5d	row/col to tilemap offset
4e60	derive the write cursors
4e65	26-tile prompt strip
4e68	RECORD YOUR INITIALS prompt glyphs
4e6c	stamp the prompt strip
4e73	colour the prompt column
4e78	three initials still to enter
4e7b	read the earned rank again
4e7e	is it the top rank?
4e80	rank 1 display
4e82	is it the second rank?
4e84	rank 2 display
4e86	rank-3 initials colour
4e88	fill rank 3's record
4e8c	blink cell for rank 3
4e8f	colour cell for rank 3
4e94	rank-2 initials colour
4e96	fill rank 2's record
4e9a	blink cell for rank 2
4e9d	colour cell for rank 2
4ea2	rank-1 initials colour
4ea4	fill rank 1's record
4ea8	blink cell for rank 1
4eab	colour cell for rank 1
4eb0	restart the idle timeout
4eb3	start each initial on the home letter
4eb6	paint the initial's colour cell
4eb7	draw the current letter in the cell
4eba	hold the letter on screen 8 frames
4ebd	swap to a blank (the blink)
4ec1	hold the blank 4 frames
4ec4	read the stick: step or commit the letter
4ec7	how many initials remain
4ecb	still entering: keep looping
4ecf	all three entered: rebuild the screen
4ed2	play the confirmation sound
4ed7	hold the finished screen briefly
4edc	clear the earned-rank selector
4edf	draw the final score readouts and return
4ee2	read the idle timer
4ee7	abandon entry after the idle timeout
4ee8	otherwise blink the next letter
4eea	read the debounced joystick/button input
4eed	test the step-letter-down input
4eef	if held, step the current letter down
4ef1	test the step-letter-up input
4ef3	if held, step the current letter up
4ef5	test the other step-letter-down input
4ef7	if held, step the current letter down
4ef9	test the other step-letter-up input
4efb	if held, step the current letter up
4efd	test the Fire/commit button
4eff	no entry input this frame, leave the letter as is
4f00	blank the top cell of the current letter cursor
4f01	blank the cell one row below it
4f05	-32: one tilemap row, to move the cursor up
4f08	move the top cursor up one row
4f0a	move the color-plane cursor up one row
4f0e	re-seat the letter index to its home value
4f10	stamp the committed letter one row up
4f12	read initials letters still to enter
4f15	count this committed letter off
4f16	store letters remaining
4f1b	restart the entry frame counter
4f1e	play the letter-commit sound
4f21	hold for 20 frames
4f23	hold 20 frames then return
4f26	play the letter-step sound
4f29	step the current letter down one
4f2c	was the letter off (255)?
4f2d	engaged: keep the stepped letter
4f2f	from off, re-enter at the top letter
4f33	did it fall below the bottom letter?
4f34	still a valid letter, return it
4f35	stepped past the bottom, turn the letter off
4f38	play the letter-step sound
4f3b	step the current letter up one
4f3c	not rolled off the off-value, keep it
4f3e	rolled over from off, re-enter at bottom letter
4f42	stepped past the top letter?
4f43	still in range, return the letter
4f44	stepped past the top, turn the letter off
4f49	mark the mode as the color-test screen
4f4c	blank the whole display
4f4f	read the trigger inputs
4f54	a trigger not held, re-decode the DIP switches
4f59	other trigger not held, re-decode the DIP switches
4f5e	settle one frame before the first fill pass
4f61	first pass color (128)
4f63	store this pass's color byte
4f66	4 blocks of 256 cells = 1024 cells total
4f68	rising tile-shape index
4f6a	tilemap base
4f6d	color-map base
4f70	paint the cell with the rising tile shape
4f71	flood the cell with this pass's color
4f74	next tile shape, rolling over every 256
4f75	finish this 256-cell block
4f77	repeat across all 4 blocks
4f7b	hold the pattern 120 frames
4f7e	reload the pass color
4f81	step to the next color
4f82	repeat until the color rolls past 255
4f84	test pattern done, restart the attract loop
