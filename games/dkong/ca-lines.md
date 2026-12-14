0002	mask the vblank NMI before initialising
0005	power-on setup, then the main loop
0008	read the attract flag
000b	shift the attract bit into carry
000c	clear: a game is credited, let the caller run
000d	no game: step over the caller's return address
000f	so the caller's remaining work is abandoned
0010	read the player-alive flag
0014	Mario is alive, let the caller run
0015	dead: discard the caller's return address
0017	abandon the rest of the caller's frame
0018	point at the sub-state frame countdown
001b	tick one frame off the wait
001c	the wait just expired, let the caller act
001d	still waiting: skip the caller's remainder
0020	the fast half of the sub-state timer
0023	tick the prescaler
0024	on underflow, chain into the slow half
0026	still counting: discard the caller's return
0028	two bytes per table entry
0029	the return address IS the table base
0030	restart vector for the per-board gate
0032	index the entry for this dispatch value
0033	fetch the target address, low byte
0035	then its high byte
0037	enter the selected handler
0038	four bytes per sprite-object record
003b	ten records in the block
003d	the caller's signed delta
003e	add it into this record's field
0040	step to the same field of the next record
0044	point at the current board number
0047	rotate the mask by the board number
0049	so this board's bit lands in carry
004b	this board wants it: let the caller run
004c	not this board: discard the caller's return
004e	destination: the ten sprite-object records
0051	forty bytes, ten 4-byte records
0054	copy the scene template into the block
0057	read the pseudo-random seed
005a	point at the frame counter
005d	mix in the frame counter
005e	point at the main-loop spin counter
0061	mix in the spin counter, whose rate jitters
0062	store the stirred seed
0066	save the interrupted code's registers
006f	acknowledge the NMI and block re-entry
0072	read IN2; the read is the watchdog kick
0075	isolate the SERVICE switch
0077	SERVICE switch held: leave the game ROM
007a	point at the DMA setup block
007d	blit the sprite buffer to sprite RAM
0080	attract skips the control read entirely
0084	no credited game: on to the frame tail
0087	an upright cabinet always reads IN0
008b	upright: read IN0
008e	cocktail: is player 2 the one up?
0092	read player 2's joystick port
0095	player 2 up on a cocktail: keep IN1
0098	read player 1's joystick port
009b	keep the raw port byte
009c	the direction nibble: right, left, up, down
009f	last frame's raw port, for the edge test
00a3	keep only bits that went from 0 to 1
00a4	isolate the JUMP button's press edge
00a8	lift the jump edge into bit 7
00a9	merge it with the direction nibble
00ac	store the cooked word and the raw port
00b0	test the service / soft-reset line
00b2	soft-reset the machine
00b5	point at the frame counter
00b8	advance the frame clock; this frees the main loop
00b9	stir the pseudo-random seed
00bc	debounce the coin line, award credits
00bf	push the sound shadows to the hardware
00c2	push the epilogue as the dispatch's return
00c6	0 power-on, 1 attract, 2 credited, 3 in-game
00c9	dispatch through the table that follows
00d2	restore the interrupted code's registers
00db	re-enable the vblank NMI for the next frame
00df	return to the interrupted main loop
00e0	point at the eight sound-trigger shadows
00e3	and at the eight sound-latch bits
00e6	the driver is silent during attract
00ea	no credited game: leave the latches alone
00eb	eight triggers, one per latch bit
00ed	read this trigger's frame countdown
00ef	zero: release this sound's bit
00f2	count the assert down one frame
00f3	and hold the latch bit asserted
00f5	drive the addressable latch bit
00f6	next latch bit
00f7	next trigger shadow
00fa	point at the priority-tune countdown
00ff	a priority tune is still running
0103	step back to the background tune index
0104	no priority tune: play the looping theme
0108	tick the priority tune's frame count
0109	step back to the priority tune index
010a	it overrides the background tune
010b	hand the tune index to the sound CPU
010e	the sound-CPU interrupt countdown
0113	nothing queued: drop the interrupt line
0116	count the queued interrupt down
0117	and raise the line this frame
0118	drive the sound-CPU interrupt line
011c	eight latch bits and their shadows
011f	the addressable sound latch
0122	and its readable work-RAM shadow
0125	release the latch bit
0126	and clear its shadow to match
012b	then the four-byte tune control block
012d	clear the tune and priority controls
0131	drop the sound-CPU interrupt line
0134	and silence the tune latch
0142	DRQ low before touching the controller
0146	mode register; this resets the byte flip-flop
014b	source address low: the sprite buffer
0150	and its high byte, same register
0155	the source channel's transfer count
015a	and its high byte
015f	destination address low: sprite RAM
0164	and its high byte
0169	the destination channel's count
016e	and its high byte
0173	the DRQ rising edge IS the blit
0177	drop DRQ again
017b	read the coin/start input port
017e	COIN1 is bit 7
0180	point at the coin edge latch
0183	a coin is on the line
0186	line idle: re-arm the latch
0189	was the latch still armed?
018b	already counted; a held line cannot repeat
018d	a game in play keeps its own audio
0192	in-game: no chime
0195	cut whatever is playing
0198	assert the chime for three frames
019a	fire the coin-insert chime
019e	consume the edge latch
01a0	step to the partial-coin tally
01a1	count this coin pulse
01a2	point at the coins-per-credit setting
01a6	is the tally a full coin group yet?
01a7	not yet; leave the tally standing
01a8	full group: reset the tally to zero
01a9	point at the credits-per-coin setting
01aa	and at the credit count
01ac	read the current credit count
01ad	credits are capped at ninety
01af	at the cap: award nothing further
01b0	add the credits this group buys
01b1	keep the count in packed decimal
01b2	store the new credit count
01b3	the deferred credit task, opcode 4
01b6	onto the task ring
01c3	blank the screen
01c6	the nine-byte score template in program data
01c9	the three score slots: P1, P2 and high
01cf	P1 zero, P2 placeholder, factory high score
01d3	start in attract
01d6	level 1
01d9	one life, for the indicator
01dc	repaint the lives and level panel
01df	unpack the operator settings
01e4	raise the flip-screen latch
01e7	advance to state 1, attract
01ea	select the 25m board
01ee	clear the in-game sub-state selector
01f1	stamp player 1's static 1UP marker
01f4	the first of three opening task messages
01f7	post it onto the task ring
01fa	draw-score task for the high score
0200	draw-score task for player 1's score
0207	read the operator dip-switch bank
020a	keep the switch byte
020b	point at the settings block
020e	bits 0-1 select the lives count
0210	three to six lives
0213	on to the bonus-life threshold
0216	bits 2-3 select the bonus-life threshold
0219	use it as a repeat count
021a	setting 0 is 7000 points
021c	take that default
021f	the others start at 5 and step by 5000
0221	add five thousand per step
0223	the threshold is packed decimal
0226	store 7/10/15/20 thousand
0227	on to the four coinage counters
0229	defaults: one coin per credit, one credit
022c	and one coin for 1P, two for 2P
022f	bits 4-6 hold the coinage setting
0234	leaves the 0..3 selector in A, bit 4 in carry
0235	no coinage bits set: keep the defaults
0238	bit 4 picks how the selector is spread
023b	one coin buys selector+1 credits
023d	a 2-player game costs the same as 1-player
0241	a credit costs selector+2 coins
0245	and a 2-player game costs twice that
0247	coins for a 1-player game
0249	coins for a 2-player game
024b	coins swallowed per credit group
024d	credits awarded per completed group
024e	on to the cabinet setting
024f	read the switch bank again
0252	bit 7 is the cabinet type
0255	set means upright
0258	clear means cocktail
025a	a fixed option table in program data
0260	170 bytes, the same whatever the switches say
0266	sixteen passes of 256 bytes: the whole page
0268	the base of work RAM
026c	256 bytes per pass
0272	real RAM ends early; the tail lands on nothing
0274	four passes: one kilobyte of sprite RAM
0276	the base of sprite RAM
0281	four passes: one kilobyte of video RAM
0283	fill with the BLANK tile; zero is a real glyph
0285	the base of the tilemap
0291	the base of the 32-slot task ring
0294	sixty-four bytes, two per slot
0296	0xFF marks a slot free
029e	park the enqueue pointer at the ring base
02a1	and the dequeue pointer: an empty queue
02a5	sprite bank off
02a8	both palette banks off
02af	flip-screen on
02b2	the first push lands on the last byte of RAM
02b5	silence the audio hardware
02ba	unmask the vblank NMI; from here it can fire
02bd	the scheduler's table lives in page 0x60
02bf	the dequeue pointer
02c3	read the task opcode at the queue head
02c4	double for the table; bit 7 marks it free
02c5	a real task: dispatch it
02c7	blink the player-up marker
02ca	grant the score bonus life
02cd	the spin counter that jitters the seed
02d0	one per pass, however long the frame took
02d1	the last frame this loop serviced
02d4	has the vblank moved the frame counter on?
02d8	unchanged: this spin IS the vblank wait
02da	a new frame arrived; remember it
02db	ramp the difficulty
02de	step the fixed hazard
02e3	the doubled opcode as a table offset
02e8	mark the opcode slot free again
02eb	take the task's argument byte
02ec	and free that slot too
02f0	wrap the dequeue pointer to the ring base
02f6	store the advanced dequeue pointer
02f9	the handler takes its argument here
02fa	the main loop is the handler's return address
02fe	the table of task handlers
0306	enter the task handler
0315	read the frame counter
0318	keep it; bit 4 is the blink phase
0319	repaint only on every sixteenth frame
031c	no indicator during attract
031d	which player is up
0320	that player's column
0323	one tilemap row back between cells
0326	the blink phase
0328	clear: paint the marker
032a	the blank tile
032c	blank the three-cell column
0331	a lone player's marker just blinks
0336	two players: show the other one instead
0339	the other player's index
033b	its column
033e	the number tile: 1 for P1, 2 for P2
0341	then two fixed tiles up the column
0347	player 1's indicator column
034c	player 2's indicator column
0350	already granted this player?
0354	at most one bonus life per player per game
0355	player 1's hundreds/thousands digit pair
0358	the player up owns the score
035e	player 2's instead
0362	the thousands digit
0367	the ten-thousands digit
0369	pack the score's thousands into one byte
036d	line it up with the threshold's format
036e	the operator-set bonus-life threshold
0372	not there yet
0375	latch it so it happens only once
0378	the player's lives count
037b	award the extra life
037c	repaint the lives panel
037f	the outer rate divider
0383	counts every serviced frame
0385	the body runs once in 256 frames
0386	the board's difficulty clock
038b	one step per outer tick
038e	recompute only on every eighth step
0392	how far the clock has run this board
0394	difficulty rises with the level too
039c	clamped at five
039e	the barrel and fire behaviour read this
03a2	the mask: 25m and 50m only
03a4	the board gate; 75m and 100m skip it all
03a5	and Mario must be alive
03a6	an event gate; bit 0 set suppresses this pass
03ab	a 4-frame prescaler
03af	the body runs one pass in four
03b0	reload it
03b2	the hazard's phase byte
03b6	bit 0 clear: nothing to animate this pass
03b7	where the jittered sprite byte lands
03ba	the sprite byte for this arm
03bc	the fixed hazard's object record
03c0	bit 1 picks one of two arms
03c4	the record's X hit extent
03c8	and its Y hit extent
03cd	sprite byte 0x42 on this arm
03d1	the release counter
03d8	re-arm the hazard's phase bit
03db	ask for a new fire to be released
03e0	reload the release counter to sixteen
03e4	the record's X hit extent
03e8	no Y extent on this arm
03f2	store the sprite byte
03f3	jitter it on the spin counter's low bit
03f8	nudge the sprite one frame on
03fb	the 50m conveyor board has a preamble
0400	any other board: straight to the cycle
0403	the X field of the ten sprite-objects
0406	the 50m object's signed step this frame
040a	slide the whole row of props by it
040b	the third record's shifted X
040e	measure it against a fixed anchor
0410	the 50m column painter adds this back
0413	is a sweep already running?
0417	step it on
041a	a sweep starts at the frame-counter wrap
041e	not yet: repaint only
0423	arm a fresh sweep
0426	the sweep counter
0429	one step per frame
042d	the sweep has topped out
0430	a gate that suppresses the reload
0434	gate shut: repaint only
0439	act only on a 32-frame boundary
043b	in between: repaint only
043e	one of two sprite-object templates
0441	bit 5 alternates them every 32 frames
0445	the other template
0448	reload the ten records
044b	a three-frame sound beat
044d	assert it on the cascade's trigger
0450	route the cascade by board
0454	the even boards shift X
0458	75m repaints with no sprite shift
045b	25m: the Y field of the ten records
045e	nudge the whole row up four pixels
0465	restart the sweep counter
0467	and lower the active flag
0468	the reload gate again
046c	shut: repaint only
046f	re-seed the block from its template
0478	the X field of the ten sprite-objects
047b	100m's fixed shift
047d	which even board?
047e	100m keeps the fixed shift
0481	50m uses its own staged delta
0485	slide the whole row by one delta
0486	the sweep counter is this frame's phase
048a	the painters step one tilemap row
048d	the rivet board has its own painter
0492	100m
0497	phase 0: the low code
049a	the high colour code
049c	bit 6 of the counter is the colour toggle
049e	set: paint high
04a1	the low colour code
04a3	the top of the flashing colour column
04a6	lay three descending codes down it
04a9	sprite record 1's code byte, unchanged
04ac	commit the blink sprite's code byte
04b4	only every eighth counter value
04b8	step the sprite to its alternate cell
04ba	store the advanced code
04be	the run starts at colour code 16
04c0	the top of the first colour column
04c3	16, 15, 14 down the column
04c6	the second column continues the run
04c9	13, 12, 11: one continuous gradient
04cc	the slow blink phase
04ce	blink purely on Mario's screen half
04d1	which half of the screen is Mario in?
04d6	right half
04d9	the brighter band
04db	repaint the first column in it
04e1	the first decorative sprite's code byte
04e4	raise the flip/visibility bit
04e9	the second sprite's code byte
04ee	the shared store tail commits it
04f1	the high colour code
04f3	repaint the second column
04f6	0xEF, 0xEE, 0xED down it
04f9	the first decorative sprite's code byte
04fc	force the flip/visibility bit clear
0501	the second sprite's code byte
0506	the shared store tail commits it
0509	Mario's position picks the blink phase
050c	the screen midpoint
050e	right half: blink off
0511	left half: blink on
0514	always three cells
0516	lay the colour code
0517	step by the caller's stride
0518	the next cell is one code lower
051c	the task payload picks the amount
051d	no score awarded during attract
051e	the player-up's counter
0523	three bytes per table entry
0525	the table of packed-BCD addends
052a	index the amount this payload awards
052b	start the add with a clear carry
052c	three bytes of packed decimal
052f	add, rippling the carry upward
0530	and keep the result decimal
0536	save the end of the counter
0537	point at its most significant pair
0538	the player's own score column
053b	repaint the six digits
053f	back to the top pair for the compare
0540	the high score's top byte
0547	a lower byte: the record stands
0548	a greater byte: the score leads
054b	equal so far; walk both down a byte
054f	all three equal: nothing to promote
0550	the winning counter
0553	the high-score record's base
0557	copy only the bytes not proven equal
055c	repaint the high score on screen
055f	player 1's score counter
0562	which player is up
0567	player 2's score counter
056b	one of the two score columns
0570	selector zero takes this one
0572	the other column
0578	the fixed destination cell
057c	the caller's source counter
057d	back one tilemap row, so digits climb
0580	three source bytes, six digits
0587	bring the high digit down into place
0588	emit the high digit
058b	the low digit is already in place
058c	emit it too
058f	walk the source back, the cells forward
0593	one digit
0595	write it into the tilemap cell
0598	step the cursor by the caller's stride
059d	payload 3 and up clears the lower ones too
05a0	the draw task needs the payload back
05a1	payload 0: player 1's score
05a8	otherwise player 2's
05b0	payload 2: the high score
05b4	zero all three packed-BCD bytes
05ba	repaint it, now reading 000000
05bd	step down to the next counter
05bf	clear that one
05c4	and keep going down to zero
05c8	payload 3 redraws every counter
05cb	player 1's most significant digit pair
05d2	player 2's, for any other payload
05d7	paint the six digits up that column
05da	the high score's most significant pair
05dd	paint it up its fixed column
05e0	step down to the next readout
05e2	repaint that one
05e7	and keep going down to zero
05e9	base of the canned-string pointer table
05ec	double the payload into a word index; bit 7 falls into carry
05ed	hold the erase flag across the whole run
05ee	drop what the erase flag left in the index
05f3	index the pointer table
05f6	the entry is the string's descriptor address
05fa	descriptor word 0 is the cell to start at
05fb	the characters follow the descriptor word
05fc	step back one tilemap row per character
0600	the next character
0601	the sentinel that ends the string
0603	done: drop the saved flag word and return
0606	put the character in its cell
0607	recover the erase flag
0608	not erasing, so the character stands
060a	erase mode: overwrite it with the blank tile
060d	next character
060e	and one tilemap row back
0611	non-zero while no credited game is running
0615	bit clear means a game is in play, so leave the line alone
0616	canned string 5 is the word CREDIT
0618	draw the CREDIT label down its column
061b	the credit count is the source byte
061e	step one tilemap row up between the two digits
0621	the credit readout's digit cells
0625	one packed byte, so two digits
0627	returns to this routine's caller
062a	a task payload of 0 means cash the readout in
062e	how much is showing on the readout
0632	still counting: take one notch off it
0635	already bottomed out, so nothing to do
063a	the board's starting bonus
063d	divide it by ten by repeated subtraction
0645	the quotient is the tens digit
0646	swap it into the high nibble of the packed byte
064a	seed the readout with it
064d	the tile block that frames the readout
0650	the first of six columns
0653	six columns of three cells each
0655	three written plus 0x1D reaches the next column
0667	render the freshly seeded value
066b	the low nibble is the units digit
0673	the high nibble is the tens digit
0675	tens digit present: stamp both tiles
067a	latch the background-music command
067d	a fixed tile into two more field cells
0685	shift the units digit into the second tile row
0687	a blank tile in place of the suppressed leading zero
0689	the high digit's field cell
068d	the low digit, one screen column earlier
0691	two digits, one per nibble
0695	the low digit indexes the award table directly
069d	now the high digit
06a3	offset by ten, so it is worth ten times as much
06a8	take one notch off the packed counter
06ac	it held 01, so the readout has bottomed out
06b1	correct the decrement back into packed decimal
06b5	show the new value
06b8	keep the caller's count of lives in play
06b9	skip the whole HUD redraw during attract
06ba	six marker slots
06bc	step one tilemap row up per slot
06bf	the bottom marker slot
06c2	blank tile
06ca	reserve lives are lives minus those in play
06cb	none in reserve, so draw no markers
06cf	back to the bottom slot to fill markers
06d2	one marker tile per reserve life
06da	fixed furniture tile beside the indicator
06df	and a second one
06e4	the level number is clamped to 99
06ea	write the clamp back
06ed	split the level into digits by subtracting ten
06f5	undo the last subtraction to leave the units
06f6	the level's units digit
06fa	and its tens digit
06fe	which step of the credited game this frame runs
0701	vector through the 29-entry table that follows
073c	the attract sub-state byte, used by both arms
073f	an accepted coin shows up as a credit
0743	a credit is waiting: leave attract
0746	the current attract sub-state
0747	vector through the ten-entry table that follows
075c	restart the sub-state sequence for the credit screen
0761	step the game state on, attract to credited
0763	the body runs only when both halves of the timer expire
0765	clear the paired scratch byte
0768	clear the object-insert request
076d	board 1, the 25m girders
0770	level 1
0773	one life, which no dip setting can produce
0776	lay out the fresh board
0779	the two-bit palette-bank latch
077f	both bits clear selects bank 0
0781	draw-string task for the first title string
0787	and the second title string
0791	wait two frames
0794	then step attract to its next sub-state
079b	2UP is drawn only in a two-player game
07a3	both coinage settings, read as one word
07a7	the coins-per-credit readout cell
07aa	its tail sets up the second pass
07ad	the one-player price digit
07af	two cells along is one screen column
07b0	the two-player price digit
07b2	a price of exactly ten needs two tiles
07b7	the ones digit of ten
07b9	its tens digit, in a fixed cell elsewhere
07bc	hand the second pass its digits, 1 and 2
07bf	and its target cell further down the screen
07c9	step to the next sub-state of this state
07cb	frames left in the current animation run
07d0	a run is already going, so tick it instead
07d5	arm a fresh 96-frame run
07d8	seed the bit pattern this run streams out
07dc	the tick that reached zero ends the run
07df	the first of the two pattern latches
07e5	shift the pattern's top bit into carry
07e9	the bit was set, so raise the latch
07ee	the next pattern bit drives the second latch
07f4	store the pattern rotated on by two bits
07f7	the table of fill spans, count then destination
07fa	the tile stamped across every span
07fc	this span's cell count
0800	and where it starts
0809	a zero count terminates the table
080c	queue two follow-up draw tasks
0816	the sprite-object template for this screen
0820	the sprite-object block's X column
0826	and its Y column
082d	carry on with the pattern this run is streaming
0834	take one frame off the countdown
083e	wait two frames
0841	then move to the next sub-state
0845	the run is over: clear its timer
0848	and its pattern byte
084b	nothing more happens until both halves expire
084f	both expired: restart the sub-sequence at 0
0852	the first tilemap cell
0855	four passes of 256 cover all 1024 cells
0859	the blank tile
0863	the sprite shadow buffer
0866	two passes of 192 clear its 384 bytes
086a	zeroing it takes every sprite off the screen
0874	the first playfield cell
0877	all 32 tilemap rows
0879	the playfield is the central 28 columns
087b	the blank tile
087d	skip the four off-playfield cells at the row's end
0889	the first side column
088c	one whole tilemap row per cell
088f	two side columns
0893	fourteen cells each
0899	the second side column
08a0	the sprite shadow buffer
08ab	128 more bytes makes the full 384
08b2	credited step 0 sets up, step 1 waits for start
08b5	vector through the two-entry table that follows
08be	clearing this is what leaves attract mode
08c1	the credit-screen text task
08ca	step to the wait-for-start sub-state
08cb	the rest of the screen's text
08d4	both palette-bank bits clear: bank 0
08d5	one credit honours the 1-player start only
08d7	and shows the 1-player prompt
08dc	exactly one credit?
08e1	otherwise both start buttons are live
08e3	and the two-player prompt
08e7	redraw only one frame in eight
08ed	put up the start prompt
08f3	read the start buttons
08f6	keep only the buttons this credit count allows
08fb	the 1-player button
0900	the 2-player button
0905	neither, or both at once: keep waiting
0906	one credit for the one player
0909	no player 2, so clear its saved context
0913	player 1 up, one-player game
0919	two players cost two credits
091f	seed player 2's saved context
0922	byte 0 is the starting life count
0927	bytes 1-7 are a fixed template
092f	post the bring-player-2-in task
0935	player 1 up, two-player game
0938	active player and 1P/2P flag, one store
093e	seed player 1's context the same way
094e	post the bring-player-1-in task
0955	the credited sub-state machine is done
095a	state 3 is gameplay
0965	one message for handler 4
096b	then handler 3 with the first string id
096e	six string ids in a row
0973	step to the next string id
0977	the credit count
097a	adding this is adding BCD minus one
097d	decimal-adjust it, so 00 wraps to 99
097f	post the credit-changed redraw task
098c	the flip-screen latch
0991	flip is on by default
0995	zero for a one-player start
099c	one player: sub-state 1, flip left on
099f	an upright cabinet keeps the flip
09a7	cocktail: clear it so player 2 sees it mirrored
09a8	two players: sub-state 3
09ab	player 1's saved context
09ae	the live context block, lives first
09b1	eight bytes: lives, level, sequence pointer, progress
09b6	the pointer just restored, not the old one
09b9	the board it names: 1 = 25m through 4 = 100m
09ca	two players: hold 120 frames
09cd	on the player-alternation screen
09d0	one player: proceed on the next frame
09d3	straight to sub-state 5
09da	clearing both bits selects palette bank 0
09dd	post this step's two draw tasks
09eb	advance the board setup, 2 to 5
09f0	the player digit of the 2UP marker
09f5	'U', one tilemap row up
09fa	'P', one row further up
09fe	player 2's saved context
0a01	the live context block, lives first
0a09	player 2's own place in the board order
0a0d	cache the board it names
0a12	hold 120 frames before player 2's turn
0a17	then sub-state 4
0a1f	clearing both bits selects palette bank 0
0a22	post this step's two draw tasks
0a33	chain the setup cascade on to sub-state 5
0a37	post the four fixed screen-build tasks
0a52	step to the next sub-state
0a55	the player digit of the 1UP marker
0a5a	'U', one tilemap row up
0a5f	'P', one row further up
0a63	nothing happens until the sub-state timer expires
0a6a	re-arm for one frame so the next step runs at once
0a6d	advance to the opening cutscene
0a6e	the play-intro flag
0a73	the intro is wanted, so stop here
0a74	intro suppressed after a death: skip to the how-high screen
0a76	which beat of the cutscene this frame runs
0a79	vector through the eight-entry table that follows
0a8f	palette bank 1 for the cutscene
0a92	the cutscene's girder-and-ladder segment table
0a98	the blank tile, into two cells of the drawn layout
0aa0	one more fixed tile for the cutscene screen
0aa6	clear the cutscene's tick counter
0aac	seed the first walk pointer
0ab2	and the second
0ab7	arm the 64-frame gate the next beat waits on
0abd	step the cutscene to beat 1
0abf	do nothing until that 64-frame gate expires
0ac0	the ten-record sprite template for this beat
0ac9	nudge every record's X into scene position
0acf	and every record's Y
0ad4	seed the climb's scroll index
0ad8	overwrite what the X pass left in record 1
0ade	queue the intro tune
0ae1	held for three frames
0ae6	step the cutscene on
0aeb	the cutscene's own tick counter
0aee	every sixteenth tick
0af0	slide the climb strip up a row
0af3	the climbing figure's Y, which walks upward
0af6	has it passed the top-out row?
0af8	not yet, so climb again next frame
0afb	topped out: arm a 32-frame pause
0b01	step the cutscene on
0b02	let the shared gated tick advance it next
0b0a	odd frames idle, so the walk runs at half rate
0b0b	the walk cursor into the delta table
0b0f	the sentinel that ends the walk
0b15	advance the cursor one byte
0b18	the signed Y delta
0b19	add it into every record's Y
0b1e	walk done: load the next sprite template
0b24	copy eight more bytes into the sprite buffer's head
0b2f	shift the fresh row along X
0b35	and up four on Y
0b3e	scroll the climb strip until the index reaches ten
0b45	assert this beat's sound for three frames
0b48	draw the next layout segment table
0b4e	the blank tile, into two cells of the drawn layout
0b58	five bands still to stamp
0b5d	arm the 32-frame pause
0b63	step the cutscene on
0b64	let the gated tick advance it
0b6c	odd frames idle, so the scroll runs every other frame
0b6d	the walk cursor into the delta table
0b71	the sentinel means the scroll path has wrapped
0b77	advance the cursor one byte
0b7e	add the signed delta into every record's Y
0b84	and slide every record one pixel left
0b89	rewind the cursor to the table start
0b8e	assert the band's sound for three frames
0b91	the band record table
0b98	scale the remaining band count by sixteen
0ba1	draw that band's girders and ladders
0ba7	one band placed
0ba8	more bands go down on later wraps
0bab	all bands placed: hold 176 frames
0bb1	step on to the final beat
0bb3	the sound-priority pair
0bb6	the phase countdown as the frame begins
0bb9	at 144 frames left, Kong roars
0bbd	the roar tune
0bc0	held for three frames
0bc5	bump the cutscene sprite byte up
0bc8	at 24 frames left
0bcf	bump that same byte back down
0bd1	tick the countdown; nothing more until it expires
0bd3	the cutscene is over: wrap the step sequence
0bd6	re-arm the timer to 1 for the next screen
0bd8	move the sub-state on to the how-high screen
0bda	unconditional, ahead of the frame gate
0bdd	everything below runs only on the expiry frame
0be1	task 6 redraws the lives markers
0be3	passed as the count of lives in play
0bed	palette bank 1 for the how-high screen
0bf5	the level-start tune
0bf8	held for three frames
0bfd	reset the climb-figure record index
0c02	seed the sprite-slot walk pointer
0c08	the height is clamped to five girders
0c0e	write the clamp back
0c11	the board-order pointer as it was last time
0c15	and where it is now
0c19	unchanged, so the same height as before
0c1e	a board was cleared: one girder taller
0c1f	remember it for next time
0c25	the height index is the girder-row count
0c26	the first girder cell
0c29	the first girder tile code of the row
0c36	the last girder tile code ends the row
0c3c	step to the next four-tile group
0c43	the climb-figure record index
0c47	step it for the next row
0c4b	four bytes per figure record
0c4f	keep the girder cursor across the figure copy
0c50	the climb-figure record table
0c54	the sprite slot this row's figure goes in
0c5d	copy the record's three bytes into the sprite slot
0c6a	a fixed tile just below the figure
0c72	the next figure sits four slots back
0c7a	back up to the next girder row
0c7f	one row per unit of height
0c82	post the screen's composition task
0c8b	hold the finished screen 160 frames
0c8f	advance the sub-state by two
0c91	build the board only on the frame the timer expires
0c92	wipe the previous board
0c96	start the bonus readout at zero
0c99	the opening task: opcode 5, argument 1
0c9c	post it onto the deferred-work queue
0c9f	point at the two palette-bank latches
0ca2	bit 0 clear
0ca5	bit 1 set: colour bank 2 for the build
0ca7	which board is being built
0cab	board 1: the 25m girders
0caf	board 2: the 50m conveyors
0cb3	board 3: the 75m elevators
0cb6	board 4 falls through: the rivets
0cb9	back to the palette-bank latches
0cbc	raise bit 0: colour bank 3 for the rivets
0cc0	start the rivet-board background tune
0cc3	select the 100m rivet layout table
0cc6	walk the layout table into the playfield
0ccc	the rivet board has extra decoration
0cce	only on the rivet board
0cd1	on into the rest of board setup
0cd4	select the 25m girder layout table
0cd9	start the 25m background tune
0cdc	join the shared board-setup tail
0cdf	select the 50m conveyor layout table
0ce5	bit 0 set
0ce8	bit 1 clear: colour bank 1 for 50m
0cec	the 50m tune, the middle of the four slots
0cef	join the shared board-setup tail
0cf2	the elevator board's fixed scenery
0cf7	start the 75m background tune
0cfa	select the 75m elevator layout table
0cfd	join the shared board-setup tail
0d00	eight destinations to stamp
0d02	the table of video-RAM destinations
0d05	the first of the two tile codes
0d07	two cells per destination
0d09	read the little-endian destination pointer
0d0d	stamp the tile
0d0e	the second cell takes the next code down
0d14	on to the next destination
0d27	top-left cell of the first two-row motif
0d2d	the second motif, eight tilemap rows on
0d30	17 cells in each row of the motif
0d32	row one's tile code
0d37	the 15 cells left in the 32-wide row
0d3a	land on the same column, one row on
0d3d	row two's tile, directly beneath row one
0d43	the first of two tilemap row bases
0d49	the second row base, then fall through
0d4c	four cells in the first band
0d4e	the first band's tile code
0d53	the 28-cell gap between the two bands
0d59	the second band's tile code
0d5f	reset the board's work RAM and objects
0d68	hold the built board for 64 frames
0d6b	then step on to the next sub-state
0d6c	the sprite-object template in program data
0d6f	it leaves its source pointer advanced
0d72	the head of the sprite shadow buffer
0d75	two more records from the same stream
0d7d	the rivet board shifts its sprites
0d82	test bit 1 of the board number
0d83	50m and 75m need no offset at all
0d84	the Y byte of the first sprite record
0d87	shift the whole Y column up by four
0d89	apply it across all ten records
0d8b	the X byte of the first sprite record
0d8e	shift the whole X column right by 0x44
0d90	apply it across all ten records
0d91	stride four: one byte per sprite record
0d94	two records, each nudged up by 0x10
0d97	from the first sprite record's X
0d9d	two more, each nudged down by eight
0da0	from the first sprite record's Y
0da7	read the next record's kind byte
0da8	stash it for the drawers to dispatch on
0dab	the table's terminator
0dad	no records left, the board is drawn
0daf	the first point's y
0db1	keep y for the sub-tile remainder
0db3	the first point's x
0db5	keep x for the run and the remainder
0db6	the conversion clobbers the table cursor
0dbb	the cell the first point falls in
0dbf	the low bits the conversion dropped
0dc5	the same for x
0dcb	the second point's y
0dcd	the segment's height, either ordering
0dd1	make it an unsigned extent
0dd7	the second point's x
0dd9	the horizontal run between the points
0dde	the second point's sub-tile x
0de3	save the cursor across the conversion
0de8	the cell the far end falls in
0dee	kinds are compared as signed here
0df0	kind 2 and up: the girder drawer
0df3	kinds 0 and 1: the ladders
0dfc	fold the sub-tile offset into the run
0e03	the near-end cap tile for that offset
0e08	stamp it at the first point
0e0c	and its partner in the next cell
0e12	kind 0 keeps its body run
0e16	kind 1 is caps only: no body run
0e1c	pay one tile, eight pixels, off the run
0e21	run spent: cap the far end
0e24	next cell along the ladder
0e25	the uniform ladder body tile
0e2d	the far-end tile for that sub-tile offset
0e32	always stamped, at the second point
0e36	a single-cell segment closes behind too
0e3c	the ladder body tile one cell back
0e42	a non-zero remainder overhangs a cell
0e47	the partial-cell tile for the overhang
0e4a	stamp it one cell forward
0e4b	step the cursor past this record
0e4c	back to the walk for the next one
0e52	only kind 2 belongs to this drawer
0e54	kinds 3 and up go elsewhere
0e5a	the slope tile for that sub-tile offset
0e5c	the live tile code lives in this cell
0e5f	start at the girder's first cell
0e65	stamp this row's slope tile
0e68	did that run off the row's edge?
0e70	the band's first tile has no partner
0e77	the paired half-tile beside it
0e7b	on to the next tilemap row
0e7f	pay eight pixels of height per row
0e81	height spent: the girder is drawn
0e8a	a zero run means a level girder
0e92	sloping: a second row at the same code
0e9f	its paired half-tile
0ea3	on to the next row
0eb2	which way does the girder slope?
0eb4	a negative run slopes the other way
0eba	step one tile up the slope band
0ebe	stepped past the end of the band?
0ec3	shift a column on
0ec4	and wrap back to the band's first tile
0eca	stop if that shift left the row
0ecf	step the cursor past this record
0ed0	back to the walk
0ed6	step one tile down the slope band
0eda	dropped below the band?
0edf	shift a column back
0ee0	and re-seat on the band's last tile
0eeb	only kind 3 belongs to this one
0eed	kind 4 and up: the plain column fill
0ef0	start at the cell the record falls in
0ef5	the top cap tile
0ef9	step one whole tilemap row
0efd	the top cap is two tiles tall
0eff	extent spent: lay the bottom cap
0f07	a body tile
0f0f	each body row spends eight pixels
0f16	the bottom cap tile
0f17	step the cursor past this record
0f1e	a sign test, not an unsigned compare
0f20	kind 7 and up draws nothing at all
0f25	kind 4 has its own fill tile
0f2a	so does kind 5
0f2d	kind 6 takes the default fill tile
0f32	start at the cell the record falls in
0f38	lay the fill tile
0f3c	step one whole tilemap row
0f40	pay one tile of height
0f45	while height remains
0f48	step the cursor past this record
0f4c	kind 4's fill tile
0f51	kind 5's fill tile
0f56	39 bytes of player and motion state
0f5c	wiped for the fresh board
0f60	17 blocks to clear
0f62	128 bytes each
0f64	the object records and the sprite buffer
0f6f	the 64-byte board-object template
0f78	laid over the head of the cleared span
0f7a	the bonus scales with the level
0f7e	clear the carry before each shift
0f83	level times eight
0f85	level times ten
0f86	plus 40; the readout shows 100 times this
0f8c	clamped at 80
0f8e	the three bonus cells sit together
0f93	start, current and event mark, all alike
0f97	twice the bonus
0f9b	220 - 2*bonus: the bonus tick period
0fa0	floored at 40 frames
0fa2	the tick period
0fa4	and the live countdown, seeded alike
0fa8	the two constant hit-box sizes
0fb0	kept for the dispatch below
0fb1	only the rivet board has bit 2 set
0fb3	the rivet board skips these three
0fb5	three decorative sprite records
0fb8	the first one's X
0fbe	tile code
0fc1	colour attribute
0fc4	Y, the same for all three
0fc7	space the next one 16 across
0fcc	vector to this board's own object setup
0fd7	a 16-byte sprite-record template
0fe2	a 4-byte group to broadcast
0fe5	field +7 of the first fire record
0fe8	records 0x20 apart
0fea	five of them
0fef	a 6-byte record template
0ff5	a single 4-byte sprite record
1000	the pair's two start positions
1006	the group is the four bytes just below
1009	field +7 of the first barrel record
100c	eight records, 0x20 apart
1012	the same group into the next page
1015	two records; source and stride carry over
101f	a 4-byte group to broadcast
1022	field +7 of the first fire record
1025	five records, 0x20 apart
102e	another 4-byte group
1031	field +7 of the first 50m object
1034	six records, 0x10 apart
103a	read those same six records back
103e	their six hardware sprite records
1041	records 0x10 apart
1049	a 6-byte record template
104f	a 4-byte sprite record
105a	an 8-byte sprite block
1065	a 24-byte sprite block
1070	the pair's two start positions
1076	the three collision sprite records
1081	mark this board's objects set up
1087	a 4-byte group to broadcast
108a	field +7 of the first fire record
108d	five records, 0x20 apart
1096	the board's own six-record array
1099	records 0x10 apart
10a0	mark each one active
10a4	the state fill runs twice
10a6	the spawn state
10a8	the first three records only
10aa	their state field
10b4	the second pass rewrites the same cells
10b7	six X/Y pairs from a fixed table
10ba	into fields +3 and +5 of each record
10bd	six records, 0x10 apart
10c3	a 4-byte appearance group
10c6	field +7 of those same six records
10cf	read those six records back
10d3	their six hardware sprite records
10de	a 12-byte collision-sprite template
10e9	the fire records
10ed	the first fire, marked active
10f1	its X, written to both X fields
10f9	its Y, written to both Y fields
1101	the second fire, one record on
1105	its X, both fields
110d	its Y, both fields
1118	a 16-byte table sitting just below
111e	into a slot in the sprite buffer
1131	a 4-byte group to broadcast
1134	field +7 of the first fire record
1137	five records, 0x20 apart
113d	the pair's two start positions
1143	a 12-byte collision-sprite template
114e	two X/Y pairs from the table just below
1151	into fields +3 and +5 of two records
1154	two records, 0x20 apart
115a	their shared appearance group
115d	field +7 of those same two records
1166	these two records are the rivet fires
116a	the first one, marked active
116e	the second, one record on
1172	their two hardware sprite records
1186	the 4-byte template just below
1189	field +7 of the first of ten records
118c	ten records, 0x10 apart
1192	read those same ten records back
1196	ten consecutive sprite records
11a6	the caller's table fills X and Y here
11a9	two records, 0x10 apart
11af	one shared look for both objects
11b2	their sprite-code field
11bb	the pair of object records
11bf	mark the first record active
11c3	and the second
11c7	the two hardware sprite records
11d3	the object's X
11d8	its sprite code
11dd	its colour attribute
11e2	its Y, read last
11e7	on to the next object record
11ec	the first byte of the pair
11ed	into the record's +0
11f0	step past +1, which is never written
11f2	the second byte, into +2
11f5	the record gap, low byte only
11fa	the record this fills
11fe	and a 4-byte array in the sprite buffer
1201	mark it active
1206	X
1209	mirrored into the array
120d	sprite code
1214	colour attribute
121b	Y, written out of order
1221	two more fields, not mirrored
122a	the group is re-read on every pass
122c	four bytes to a group
1231	the destination steps its low byte only
1235	restore the source: it never advances
1237	step over the gap to the next record
123c	act only when the countdown expires
1240	75m starts Mario somewhere else
1242	the 75m start: X 0x16, Y 0xE0
1248	every other board: X 0x3F, Y 0xF0
124b	Mario's actor record
124f	and its hardware sprite record
1252	he is alive and being processed
1256	his start X
125b	his standing sprite code
1262	his colour attribute
1269	his start Y
126d	arm the move-step timer
1274	on to the next setup step
1275	the follow-up task: opcode 6, argument 1
127c	service the effect sprites first
127f	which phase of the death animation
1282	vector through the table just below
128b	act only when the countdown expires
128c	Mario's sprite-code byte
128f	the first death tile, pre-shifted
1291	carry out his old facing bit
1293	shift it back in: tile 0x78, facing kept
1298	on to the cycling phase
129b	thirteen ticks to run
12a0	the eight-frame tick cadence
12a8	fire the death sound, held three frames
12ac	act only on the frames the gate expires
12af	re-arm the eight-frame tick
12b5	one tick off the thirteen
12b6	the cycle is over: settle him
12b9	Mario's sprite-code byte
12bd	carry out its old bit 0
12c0	a mask: bit 0 always, bit 7 if it was set
12c2	flip the tile, and the mirror every other
12c4	on to the attribute byte
12c8	flip its mirror bit on the same tick
12ce	the settle tile, pre-shifted
12d0	carry out his old mirror bit
12d2	shift it back in: tile 0x7A, mirror kept
12d7	on to the hand-off phase
12da	a long pause before the hand-off
12de	wait out that pause
12df	clear the sprite scratch this state used
12e5	which player just died
12ec	player 2 skips on to his own handler
12ed	on to the life-loss handler
12ef	so it runs on the very next frame
12f2	everything goes quiet as the life ends
12f6	the next life skips the opening cutscene
12f9	the life count, first of the context
12fc	spend one life
12fd	how many are left
12fe	player 1's save slot
1304	saved with the life already gone
1307	lives remain: back for another turn
130a	player 1's slot for the ranking
130c	his final score
130f	format it and rank it in the table
1312	where the game-over banner starts
131b	a two-player game queues an extra render
1321	and starts the banner one column left
1322	stamp the banner across the screen
1325	queue the game-over render task
132e	hold it for 192 frames
1331	then run the game-over sub-state
1334	one player: the between-turns interlude
133d	two players: the alternation screen
1340	that is the next sub-state
1344	everything goes quiet as the life ends
1348	the next life skips the opening cutscene
134b	the life count, first of the context
134e	spend one life; unguarded, so 0 wraps
134f	how many are left
1350	player 2's save slot
1356	saved with the life already gone
1359	lives remain: back for another turn
135c	player 2's slot for the ranking
135e	his final score
1361	format it and rank it in the table
1364	two game-over render tasks
1370	where the game-over banner starts
1373	stamp it across the screen
1379	hold it for 192 frames
137c	then run the game-over sub-state
137f	the player-alternation screen
1381	player 1's saved life count
1388	player 1 is out too: the plain interlude
138b	that is the next sub-state
138f	hold this sub-state until the frame timer expires
1390	the sub-state to run if player 2 still has a game
1392	read player 2's saved life count
1395	re-arm the just-expired timer to one frame
1397	a game still in progress keeps the first choice
139a	none left, so take the other sub-state
139d	publish the chosen follow-on sub-state
13a1	hold this sub-state until the frame timer expires
13a2	the sub-state to run if player 1 still has a game
13a4	read player 1's saved life count
13a7	share the twin handler's re-arm and choice
13aa	read the cabinet orientation switch
13ad	mirror it into the flip-screen latch
13b1	restart the in-state sub-sequence
13b4	1 into both halves of the player-index pair
13b7	currentPlayer and activePlayerIndex together
13bc	player 1 is up
13bf	player 1 is the active player
13c2	restart the in-game sub-state sequence
13c6	upright: player 1 never sees the mirror
13ca	the score staging area
13cd	stash the caller's player tag
13ce	in attract, stop here
13d3	copy in the player's 3 packed-BCD score bytes
13d5	three bytes to unpack
13d7	where the six display digits go
13da	walk the score back to front, top pair first
13dc	rotate the high digit down
13e0	isolate the high digit
13e2	write it as the first display digit
13e5	isolate the low digit
13e7	write it as the next display digit
13e9	on to the next score byte
13eb	fourteen blanks pad the field out
13ed	a blank tile
13f2	terminator closing the 21-byte field
13f4	at most five records to bubble past
13f6	the key of the record above
13f9	the new record's own key
13fd	compare the two 3-byte keys, low byte first
1401	middle byte of the same compare
1405	top byte of the same compare
1406	the new key is smaller: its slot is found
1408	25 bytes, one whole record
140c	exchange the two records byte by byte
1413	step both keys back to the next-higher pair
141b	try the record above this one
141e	repaint the CREDIT line
1421	hold the game-over screen until it expires
1422	wipe the screen before composing
1427	clear both bytes of the player index
142d	base of the five player slot records
1430	record stride
1433	five records to scan
1435	look for a record still marked player 1
1438	player 1 is still up
143c	on to the next record
143e	rescan from the first record
1443	now look for one still marked player 2
1446	player 2 is still up
144c	neither player is left in play
1451	player 2 is the active player
1454	player 2 is up; scoring keys off this
1457	compose with key 0, letting the cabinet decide
1459	the cabinet orientation switch
145c	an upright cabinet forces the flip on too
145d	orient the display for the player up
1462	no wait: the new sub-state runs next frame
1468	advance the sub-state selector
1469	screen-text task, first of twelve arguments
146c	twelve draw messages to post
146e	post one screen-text message
1471	next argument in the range
1477	attract display orientation
147a	state 1 is attract, dispatched next vblank
147d	no credited game in progress
1482	clear the sub-dispatch index
1486	repaint the CREDIT line
148d	a three-way mode latch here, not a countdown
148e	already running: skip the one-shot setup
1491	clear both palette-bank latches
1497	mark the display running
1499	seed the item's state block
149c	frame divider between position steps
149f	digit-source toggle
14a2	frames to the next sprite animate
14a5	the point value starts at thirty
14a8	frames between value ticks
14ab	grid position index starts at zero
14ad	top of the value's video column
14b0	park the column cursor there
14b3	base of the player slot records
14ba	search key is twice the player index plus one
14bc	record stride
14bf	four rows to scan
14c3	found the item's row
14c7	next row; an unmatched key stops at the last
14c9	remember the item's slot row
14cc	thirteen bytes back
14d0	where the exit copy will land
14d5	the item's grid position
14d9	draw the item at its cell
14dc	the value's display timer
14e0	not time to tick the value yet
14e3	reload the display timer
14e5	the point value sits just below
14e6	count the value down one
14e7	value exhausted: tear the item down
14ee	split the value into tens and ones
14f3	recover the ones digit
14f5	stamp the ones digit on screen
14f9	stamp the tens digit on screen
14fc	the position-step divider
14ff	keep this frame's count
1500	reload the divider
1502	the item's walk is driven by the control word
1507	bit 7 runs the video-column walk instead
150a	is any direction held?
150f	idle: reset the divider to one
1514	count the divider down
1515	expired, so the item moves this frame
1519	still counting; no move this frame
151d	bit 1 steps the position backwards
1522	the current grid position
1525	step forward one cell
1526	past the last cell?
152b	wrap round to the first
152d	publish the new position
1533	redraw the item at the new cell
153c	step back one cell
153e	still in range
1541	underflowed: wrap to the last cell
1546	the column walk keys off the same position
1549	at 0x1c the cursor advances a column
1550	the walk has run out: tear the item down
1553	the column cursor
1556	the column floor
155c	already at the floor: stamp nothing
155f	restore the cursor
1560	turn the position into its glyph
1562	stamp it into the column
1563	one tilemap row
1566	retreat the cursor a column
1567	store the cursor back
1570	one tilemap row
1573	advance the cursor a column
1575	the column ceiling
157d	past it: wrap to the top of the column
1580	a blank tile
1582	clear the cell the cursor now sits on
1586	restore the advanced cursor
158a	the sprite animation timer
158e	nothing to animate yet
1591	which digit source was used last time
159a	flip the source to the canned template
159d	the canned digit template
15a0	the item's slot row
15a4	the destination cell that row holds
15ad	paint the six value digits up the column
15b2	reload the animation timer
15b9	flip the source back to the slot record
15c0	the digits start three bytes into it
15c6	the item's slot row
15cb	clear the item's slot
15cf	mark the display done
15d2	step the sub-state back one, ending the phase
15d3	twelve cells to copy
15d5	from the top of the value's column
15d8	into the item's slot record
15dc	walking one tilemap row up each time
15e8	five follow-up tasks
15ea	first task argument
15ed	post one
15f3	and one more task after them
15fc	two bytes per grid entry
15fe	the stored 30-cell position grid
1601	index the entry for this cell
1603	the item's sprite record
1608	X from the grid entry
160a	the item's tile code
160d	its colour attribute
1611	Y from the grid entry
1615	park the moving sprite rows off-screen
1618	route on the board just cleared
161b	bit 0 marks 25m and 75m
161f	which step of the interlude this frame is
1622	vector through the six-entry table below
162f	bit 1 marks the 50m board
1630	neither bit set means 100m
1633	which step of the interlude this frame is
1636	vector through the five-entry table below
1641	one frame of the effect-sprite machine
1644	which step of the rivet finale runs now
1647	vector through the six-entry table below
1654	silence sound, put the heart on screen
1657	the scene's first ten-record pose template
165a	stamp it over the object block
165f	hold the pose 32 frames
1662	the interlude's step selector
1665	move the sequence on, whatever the board
1666	mask bit 0: the 25m board only
1668	board gate; other boards stop here
1669	the Y byte of sprite-object record 0
166c	minus four
166e	raise all ten records four pixels
1670	hold the current pose until the timer expires
1671	this step's ten-record pose template
1674	swap it in over the staged pose
1679	hold the new pose 32 frames
167f	advance the interlude's step selector
1680	mask bit 2: the 75m board only
1682	board gate; other boards stop here
1683	the Y byte of sprite-object record 0
1686	plus four
1688	drop all ten records four pixels
168a	hold the pose until the timer expires
168b	this step's ten-record template
168e	stamp it over the object block
1693	record 1's X back to its fixed value
1697	park record 7 for the whole next step
169a	park record 9 with it
169d	zero the counter the climb animates on
16a0	the shared step tail
16a3	silence sound, put the heart on screen
16a6	record 2's current X, read before the copy
16a9	how far it sits from the template's anchor
16ab	the fixed ten-record figure template
16ae	stamp it over the object block
16b1	the X byte of sprite-object record 0
16b5	carry all ten records back to that X
16b9	move the sequence on
16bc	clear the reversal flag: keep going
16bf	the published signed per-frame step
16c3	record 2's X, the group's leading edge
16c6	has it reached the rail region?
16c8	at the rail region
16cb	is the step heading into the near edge?
16cd	heading away, so just slide
16d2	schedule a reversal on the next tick
16d5	advance the object's timers and direction
16d8	take the freshly published step
16dc	the X byte of sprite-object record 0
16df	slide all ten records one step along X
16e1	short of the rail threshold?
16e3	arrived, so reinitialise
16e6	still travelling into the rail?
16e8	yes: bounce off it
16eb	already moving away, just slide
16ee	the stored ten-record template
16f1	reload the sprite-object block
16f6	patch record 1's X after the copy
16fa	park record 7
16fd	park record 9
1700	clear the board-object bookkeeping byte
1706	advance the interlude's step selector
1708	zero every sound output before the scene
170b	the heart's sprite record
170e	X
1711	the whole-heart tile code
1714	colour attribute
1717	Y
1719	the blink sprite's code byte
171c	the colour cycle toggles bit 7 to blink it
171e	one tilemap column
1721	one row apart
1724	blank tiles, so the three cells are cleared
1726	write 0x10, 0x0F and 0x0E down them
1729	the sound-priority pair
172c	restore the priority the silencing zeroed
172f	hold it three frames
1732	every eighth call it climbs 4px
1735	the probed record's Y
1738	has it cleared the top threshold?
173a	still climbing: hold this step
173c	park a sprite X at the left edge
173f	and its neighbour
1742	and object record 1's X
1747	record 7 back to its template X
174b	record 9 back to its template X
174e	the heart's tile code
1751	step it on one: the heart breaks
1755	move the interlude on
1757	march the block up the screen
175a	park records risen off the top
175d	bump the returned pointer and stride into shape
175f	abandon the frame unless all ten are clear
1764	dwell 64 frames before the next sub-state
176a	step to the next arm of the sequence
176f	the Y byte of the last record
1772	ten records to sweep
1775	read this record's Y
1776	back up to the record's X
1778	has it risen above the top line?
177d	park it at the left edge
177f	on to the record below
1783	ten slots to check
1787	an occupied slot aborts the caller
178a	next slot
178d	all ten empty
178e	hold until the sub-state timer expires
178f	the board-order pointer
1792	step one entry forward
1793	the board waiting there
1794	the table's end marker?
1799	wrap to the start of the repeating group
179c	and take the board there instead
179d	store the advanced pointer
17a0	publish the board coming up
17a6	post its deferred task
17aa	the next cleared-board run starts at 0
17b0	wait 48 frames
17b3	then the how-high interlude sub-state
17b7	cut every sound line before the scene
17ba	the sound-priority pair
17bd	the tune this scene opens with
17c0	hold it three frames
17c2	the blank code the two runs count down from
17c4	one tilemap row between cells
17c7	three cells near the top of the screen
17ca	blank them
17cd	three more, the codes carrying on down from the first run
17d3	the first of four bands -- the board's structure is erased
17d9	a bare girder low on the screen
17df	the next band up
17e5	a second girder eight pixels above it
17eb	and the next
17f1	a third girder
17f7	and the last
17fd	a fourth: the top of the heap Kong lands on
1803	Kong's ten-record figure, as the board build stamps it
1809	the X byte of sprite-object record 0
180e	carry all ten records to where the board build puts them
180f	the blink sprite's code byte
1812	the code the colour cycle toggles to blink it
1816	hold the tableau 32 frames
181b	seed the counter the next step animates on
1821	move the finale on a step
1822	aim the shared timed advancer at that byte
1826	row step: back to the left edge one row up
1829	fourteen rows tall
182b	the blank tile to stamp
182d	five cells across
1833	step to the next row up
1839	the scene's frame counter, seeded to 0x80 by the opening step
183d	it wraps 128 frames later: the pose is done
1841	only every eighth frame changes the pose
1844	one of two poses
1847	bit 3 turns over every eight frames, so the two alternate
184b	the other pose
184f	swap it in
1857	and shift the fresh copy back into place
1859	back to the pose the scene opened with
1864	shifted into place as before
1867	hold it 32 frames
186d	then move the finale on
186f	hold the pose until the frame timer expires
1870	the same figure inverted and 0x20 lower: Kong topples
1878	cue the falling sound for three frames
187e	move the finale on to the fall itself
1880	the Y byte of sprite-object record 0
1885	drop the whole figure a pixel: the fall, one pixel a frame
1886	record 4's Y, the probe for the landing
1889	the row it lands on
188b	still falling: nothing more this frame
188e	record 4 takes its landed sprite code
1891	a sprite record at the foot of the screen
1894	X, mid-screen
1897	its tile code
189a	colour attribute
189d	Y, level with the topmost girder of the heap
189f	wipe the last band of playfield left standing
18a5	and draw the girder the scene ends on
18ae	two records, plus 0x28
18b1	the Y byte of sprite records 0 and 1
18b4	drop that pair onto the new girder
18b9	zero the counter the last step winds down
18be	ring the impact sound: Kong has landed
18c4	on to the last step of the finale
18c6	the finale's countdown, left at zero by the landing step
18c9	the first tick wraps it to 0xFF, so the scene runs 256 frames
18ca	at zero the scene is over and the board moves on
18ce	the animation below steps every eighth frame
18d1	the code byte of the sprite at the foot of the screen
18d5	mirror it, so it rocks back and forth
18d8	record 4's sprite code
18dc	mask off the bit the lookup must not see
18df	step the pose round its cycle
18e2	put the bit back
18e9	32 frames into the scene
18f0	stand Mario on the girder left at the top
18f5	the scene's pose, unmirrored
18fa	at a fixed X to one side of mid-screen
18fd	unless he finished on the other side
1900	the screen midpoint
1907	then the mirrored pose
190c	and the mirror-image X
190f	recover the countdown the position test overwrote
1910	64 frames in
1913	the sound-priority pair again
1916	the closing tune for an odd level number
1918	which of the two depends on the level's low bit
191e	an even level gets the other one
1921	held three frames
1923	the heart's sprite record, filled backwards
1926	Y, a little above Mario
1929	colour attribute
192c	the whole-heart tile code
192f	X, between him and mid-screen
1931	which side he finished on, once more
1939	the mirror-image X, keeping the heart inboard
193d	the board-order pointer
1940	step one entry forward
1941	the board waiting there
1942	the table's end marker
1947	wrap back to the head of the repeating group
194a	and take the board there instead
194b	store the advanced pointer
194e	publish the board coming up
1954	one more level -- the only place the count moves
1958	post the new board's deferred task
195c	the how-high height starts over
195f	the next cleared-board run starts at 0
1965	wait 224 frames
1968	then the how-high interlude sub-state
196b	blank the screen and sprite shadow
196e	the player who is up
1971	select that player's later phase group
1973	hand the sub-state machine on
1977	lay down this frame's canned input
197a	one frame of the effect-sprite machine
197d	an effect playing owns the frame
1980	Mario's movement for this frame
1983	walk the ten barrel slots, 25m only
1986	step a barrel on its way out
1989	decide whether a release is due
198c	the fireballs
198f	75m only, while Mario is alive
1992	50m only: the travelling objects
1995	50m and 100m only
1998	the hammer object, and its tune
199b	50m only: one of two, by parity
199e	100m: a rivet he has stepped off
19a1	is his footing level?
19a4	and if it armed one, start the fall
19a7	75m; the screen bottom kills him
19aa	and carry Mario along his row
19ad	an object at Mario's exact X?
19b3	did a hazard just reach him?
19b6	the same test for his hammer
19b9	has the board just been won?
19bc	the bonus-ran-out kill sequence
19bf	count the bonus down (not on 25m)
19c2	three spare bytes -- exactly the width of one more call
19c5	the death hand-off: did he survive the frame?
19c9	still alive, and the frame is simply over
19ca	he did not: cut every sound output off
19cd	the death sound trigger
19d0	assert it for three frames, then run on into the sub-state step
19d5	step to the next sub-state handler
19d6	the sub-state timer sits just below
19d7	make the new sub-state wait 64 frames
19da	Mario's X, the key for the broad phase
19dd	three collision records
19df	base of the collision records
19e2	exact X equality, not a range
19e3	lined up: consult the narrow phase
19e6	on to the next record
19ed	the Y half of the test
19f0	step to the record's Y byte
19f3	must match Mario's row exactly
19f4	wrong row, no hit
19f5	back to the record's flag byte
19f7	bit 3 marks an object already consumed
19f9	nothing left to collect here
19fa	back to the record base
19fb	hand the record to the effect machine
19ff	effect kind 0
1a03	arm the effect for later frames
1a07	which step of the sequence is current
1a0a	vector through the step table below
1a16	clear it; the first tick wraps it to 255
1a1b	on to the counting step
1a1e	bonus still above zero: nothing to do
1a22	one frame off the pause
1a23	still pausing
1a26	on to the wait-for-landing step
1a2a	wait until Mario has landed
1a2e	still airborne, try again next frame
1a2f	drop the rest of this frame's cascade
1a30	take the death exit
1a33	mask bit 3: the 100m rivet board only
1a35	board gate; nothing to do elsewhere
1a39	the left-edge rivet column
1a3b	standing on it: only arm
1a3e	the right-edge rivet column
1a40	standing on it: only arm
1a43	was he on an edge last frame?
1a47	he has stepped off, so collect
1a4d	arm; nothing is collected this frame
1a51	disarm the latch
1a54	start the slot index at zero
1a59	off the rivet field entirely?
1a60	top bit of the row band
1a67	middle bit of the row band
1a6b	the band seam counts as that bit too
1a70	so set it as well
1a75	his X high bit picks the side
1a79	the right-hand half
1a7b	the eight rivet-present flags
1a7f	index this slot's flag
1a83	that rivet is already gone
1a84	clear the rivet's present flag
1a86	the rivets-left count
1a89	one fewer rivet on the board
1a8b	five cells per row band
1a8e	the low bit picks the half
1a92	the left half's column base
1a99	step down one band per row
1aa1	into the tilemap
1aa2	the blank tile
1aa4	erase the rivet's middle cell
1aa6	and the cell before it
1aa9	and the cell after it
1aac	arm the pickup effect
1aaf	the pickup effect kind
1ab2	flag the collection
1ab9	on his feet: run the pickup follow-up
1abd	the right half's column base
1ac6	airborne outranks everything
1ac7	a jump or fall owns the frame
1ace	still frozen from the last landing
1ad5	hammer in hand means walking only
1adc	on a ladder: the climb dispatch
1ae2	bit 7, the jump press-edge
1ae3	a fresh jump press this frame
1ae6	the horizontal limit flags
1ae9	read once for every arm below
1aec	the right-limit verdict
1aed	at the right limit, so no step
1af0	is Right held?
1af2	spend the frame on one step right
1af5	the left-limit verdict
1af6	blocked left, so try the ladder
1af9	is Left held?
1afb	spend the frame on one step left
1b01	a held hammer forbids arming a climb
1b06	Y+8, the discriminator and climb limit
1b0c	grid-align the X search key
1b10	at most twenty-one entries to scan
1b13	look the key up in the ladder table
1b16	keep which paired slot matched
1b17	Mario's sprite code
1b1b	keep only the facing bit
1b1d	the ladder-standing pose
1b25	did the match sit near the end of the scan?
1b2b	no: clear the flag again
1b2e	tag 0 commits the limits the ordinary way
1b33	near the end of the scan: nothing more
1b35	commit the pair in the opposite order
1b3b	is Down held?
1b3d	drive the descent, no on-ladder check
1b44	the up-climb needs him on a ladder
1b48	is Up held?
1b4a	advance the upward climb this frame
1b4f	commit the first climb limit
1b51	and the second
1b52	then climb if Up is held
1b55	the post-landing freeze timer
1b59	still frozen, so Mario stays put
1b5d	commit a hammer touched while airborne
1b60	Mario's sprite code
1b64	keep the facing bit, drop the pose bits
1b68	restart the walk cycle
1b6b	refresh his sprite record
1b70	route him through the ballistic handler
1b73	the airborne motion record
1b79	+128: a jump to the right
1b7c	Right is tested first, so it wins
1b7d	launch with the rightward velocity
1b80	-128: a jump to the left
1b83	is Left held?
1b87	neither held: a straight-up jump
1b8b	stash the horizontal launch velocity, high byte
1b8d	and its low byte
1b8f	the fixed upward impulse, 328, high byte
1b92	and its low byte
1b95	start the arc at frame zero
1b96	clear the accumulated horizontal remainder
1b99	and the vertical one
1b9f	keep only the facing bit
1ba1	stamp in the jump pose
1ba3	commit the jump sprite
1ba9	the take-off height the fall test measures
1baf	hold the jump sound three frames
1bb2	point at Mario's motion record
1bb9	save this frame's starting X for the swept collision test
1bbf	and its starting Y
1bc2	integrate one frame of the arc
1bc5	classify the new X position
1bc8	a verdict of 1 here is the left limit
1bc9	not the left limit, try the right one
1bcc	force a drift of +0.5 px/frame back inside
1bd4	face him right, the way he is now pushed
1bd8	is this fall already condemned?
1bdc	a killing fall keeps its arc, skip the re-base
1bdf	reflect the arc: 16*frames minus the velocity
1be2	re-base the vertical velocity on that reflection
1be8	restart the frame count, re-basing the parabola here
1bec	step the re-based arc one frame
1bf2	a verdict of 1 here is the right limit
1bf3	inside both limits, an ordinary airborne frame
1bf6	force a drift of -0.5 px/frame back inside
1bfe	face him left, the way he is now pushed
1c05	probe for a landing under Mario's feet
1c08	a verdict of 1 means he has touched down
1c09	touched down: go tick the landing counter
1c0f	is the fall-height test already armed?
1c10	armed: re-run it this frame
1c16	how far the arc is from frame 20
1c18	not that frame, take the ordinary airborne tail
1c1d	arm the fall-height test for this arc
1c20	one overlap search per arc
1c23	how many objects he cleared with that jump, graded 0, 1, 3 or 7
1c24	cleared nothing -- just draw him
1c27	the count picks the score award
1c2c	raise the effect that pays it out
1c2f	and flag it; the landing consumes it
1c33	only the frame before the trigger wraps this to zero
1c34	one hammer test per jump, not per frame
1c3a	tick the airborne counter
1c3b	it reached zero: he has landed
1c3f	arm the land-check phase
1c43	point at the ballistic block
1c46	five bytes: both velocities and the frame count
1c48	clear the arc's velocity and frame state
1c4f	stop the airborne handler driving him
1c52	read back whether the fall was condemned
1c55	invert it: a clean landing leaves him alive
1c57	a lethal one leaves him inert for the death
1c5e	keep the facing bit
1c60	snap to the standing pose
1c65	hold him still four frames on touchdown
1c69	the fall-height test is finished with
1c6c	was a pickup latched during the jump?
1c70	commit it, and off 25m cue the pickup tune
1c79	point at the take-off height
1c7c	allow 15 pixels of survivable drop
1c7e	has he fallen further than that?
1c7f	a shallow drop, he survives it
1c84	latch the fall lethal; the landing kills him
1c8a	cue the falling sound for three frames
1c8f	one pixel per frame, rightward
1c91	read the walk pacer
1c95	step still in progress, just slide him
1c9c	key the walk-cycle table for the rightward order
1c9e	advance the walk cycle one place
1ca1	store the new walk-cycle index
1ca4	its low two bits are the walk tile
1ca6	set the facing-right bit
1cab	one pixel per frame, leftward
1cad	read the walk pacer
1cb1	step still in progress, just slide him
1cb8	key the same table for the leftward order
1cba	advance the walk cycle one place
1cbd	store the new walk-cycle index
1cc0	the walk tile, with the facing bit left clear
1cc5	publish the walk tile and facing bit
1cc6	test the walk counter's low bit
1cc7	a footstep every other step, not each one
1ccc	re-arm the pacer for two 1px slide frames
1cd6	apply the signed one-pixel step
1cd7	commit his new column
1cdc	off 25m the girders are flat: leave Y be
1ce4	re-snap him to the slope under the new X
1ce8	commit the slope-corrected row
1cee	spend one frame of the step in progress
1cf2	read the climb pacer
1cf6	mid sub-step: hold the pose this frame
1cfb	down-climb pace: three frames a sub-step
1cfe	step of +2: two pixels DOWN the screen
1d03	read the climb pacer
1d07	mid sub-step: decide whether to tick the pacer
1d0c	up-climb pace: four frames a sub-step
1d0f	step of -2: two pixels UP the screen
1d15	move him the caller's two pixels along the ladder
1d1a	flip the climb's two-phase counter
1d1f	the step's centring phase
1d23	measure the new height in (Y+8) units
1d25	point at the far climb limit
1d28	reached the end of the ladder?
1d29	yes: dismount
1d2d	how far he sits above the near limit
1d2e	sitting on it: dismount
1d31	climb frame 5
1d33	exactly 8 units up?
1d38	climb frame 4
1d39	12 units up?
1d3e	otherwise climb frame 3
1d44	isolate the sprite mirror bit
1d45	toggle it: the leg wiggle that reads as climbing
1d47	stamp in the climb frame the caller chose
1d4b	on a ladder; only the dismount clears this
1d51	back up to Mario's column
1d54	force the low bits to 3: the ladder's 8px grid
1d5c	flip the climb-step toggle
1d61	a footstep every other centring step
1d67	the ladder-end pose, written flat: he faces front
1d6d	clear the climb half-step toggle
1d70	he is off the ladder now
1d76	read the climb gate flag
1d7a	flag clear: just tick the pacer down
1d7d	mirror it into the neighbouring byte
1d83	take 19 off the far climb limit
1d88	compare that against his row
1d89	still short of it: hold the pacer where it is
1d8d	spend one frame of the current walk or climb sub-step
1d91	hold the footstep latch three frames
1d95	commit the collection flag; callers pass 0
1d9b	which board is this?
1d9c	25m plays no pickup sound
1da0	queue the pickup tune
1da3	for three frames, over the background music
1da6	point at Mario's hardware sprite record
1dac	sprite X from his column
1db1	sprite code: tile plus the facing bit
1db6	his colour attribute
1dbb	sprite Y from his row
1dbd	read the effect machine's state
1dc0	branch through the four-slot table below
1dcb	arm the 64-frame hold of the display state
1dd0	step the machine on to that display state
1dd3	read the award selector
1dd7	bit 0: tier from the other bits
1ddb	bit 1: the fixed 300 award
1ddf	bit 2: draw the tier from random
1de5	no bit set: cue the award sound
1de7	and take the tier from the level instead
1deb	level 1 awards 300
1def	level 2 awards 500
1df2	every later level awards 800
1df5	read the rolling random byte
1df9	bit 0 set: the 500 tier
1dfd	bit 1 instead: the 800 tier
1e00	the 300 glyph tile
1e02	score-add task, payload 3
1e08	the 500 glyph tile
1e0a	score-add task, payload 5
1e10	the 800 glyph tile
1e12	score-add task, payload 8
1e15	post the score-add onto the task ring
1e18	point at the effect's parameter block
1e1b	the popup's X
1e1c	consume it, so the block cannot place a second popup
1e21	the popup's Y, from the block's fourth byte
1e28	post the score-add for the matched award
1e2e	place the glyph 20 pixels below Mario
1e31	and in his own column
1e36	point at the popup's sprite record
1e39	its X
1e3b	the number glyph's tile
1e3d	fixed colour attribute
1e40	its Y
1e41	board mask: 25m and 75m
1e43	on 50m and 100m the cue below is skipped
1e47	hold the award sound three frames
1e49	the machine is dormant; nothing happens this frame
1e4d	work the 64-frame hold down
1e4e	still holding, leave the effect on screen
1e50	blank the popup sprite
1e53	and return the machine to idle
1e57	read the board being played
1e5a	board 4, where the win is the rivets
1e5c	his position is never read
1e5f	board bit 0 picks the odd boards, 25m and 75m
1e63	25m and 75m
1e66	50m: has he climbed above the win line?
1e68	not yet; the movement cascade carries on
1e69	his X's high bit picks the facing he is left in
1e74	stamp the facing he is left standing in
1e7a	is he above the rescue row near Pauline?
1e7c	not yet; carry on with the frame
1e80	how many rivets are still standing?
1e84	any left and the board is not won
1e87	enter the board-cleared sub-state
1e8a	drop a level: abandon the rest of the movement cascade
1e8c	read the hit-effect latch
1e90	clear: let the caller run its ordinary frame
1e91	set: spend the frame on it
1e94	and make the caller abandon the rest of its update
1e96	read the effect sequence's step
1e99	branch through the three-slot table below
1ea0	which page the hit object's array lives on
1ea5	the page-0x65 array's sprite group
1eab	a lower page's sprite group
1eb1	a higher page: the barrel sprites
1eb4	the hit object's array base
1eba	that array's record stride
1ebe	sprite records are a fixed four bytes
1ec1	the hit record's index within the array
1ec5	index 0: both cursors are already there
1ec8	walk the sprite cursor out to the hit index
1ec9	and the object cursor by its own stride
1ecf	deactivate the object that was hit
1ed3	its kind field picks the effect variant
1ed7	zero there selects variant 2
1edc	anything else selects variant 4
1ede	stage the variant for the award setter
1ee1	point at the effect sprite's record
1ee4	take the hit sprite's X
1ee5	blank it, so the source stops being drawn
1ee7	the effect appears where the object was
1eec	the effect's tile code
1ef1	its colour attribute
1ef4	the hit sprite's Y
1ef5	copied across too
1ef9	advance the sequence to its flashing step
1efb	reload the inner beat divider
1efe	and the outer step counter
1f03	queue the hit tune over the music
1f06	for three frames
1f0c	one beat in six
1f0e	reload the beat divider
1f11	tick the outer step counter
1f12	four beats done: hand the sequence on
1f15	point at the effect sprite's tile code
1f19	flip between the two tiles of the pair
1f1d	reload the outer counter
1f21	advance the sequence to its next step
1f26	one beat in twelve
1f28	reload the beat divider
1f2b	tick the outer step counter
1f2c	the counter drains: tear the effect down
1f2f	point at the effect sprite's tile code
1f32	march the tile forward one step
1f37	reset the sequence to its first step
1f38	drop the latch, handing the frame back to play
1f3c	re-arm the parent effect machine
1f42	point it back at the effect sprite
1f46	read the fall trigger
1f4a	no ground went away this frame
1f4c	the fall starts from a whole pixel
1f52	consume the one-shot trigger
1f55	no horizontal speed: he drops straight down
1f5b	and no vertical speed: gravity alone
1f61	arc frame count back to zero
1f65	the mover drives him airborne from next frame
1f68	evaluate the drop from the first frame
1f6e	remember the height he fell from
1f72	read the board being played
1f76	barrels only roll on 25m
1f77	the first of the ten barrel records
1f7b	the sprite staging cursor
1f7e	records are 32 bytes apart
1f81	ten slots to service
1f83	the slot's active flag
1f87	only 1 runs; 2 is claimed and skipped
1f8a	step the cursor over the bytes this slot did not write
1f8d	the fourth step, landing on the next record
1f8e	on to the next barrel record
1f90	round again while slots remain
1f93	the select byte, which outranks the mode bits
1f97	1: it is falling between girders
1f9a	otherwise the mode bits, lowest first
1f9e	bit 0: it is walking down a ladder
1fa2	bit 1: roll one pixel right
1fa6	bit 2: roll one pixel left
1fa9	no bit set: carry it along its arc
1fac	the arms work in the alternate bank; the tail swaps back
1fad	one row further down the ladder
1fb0	the row this descent stops on
1fb6	not there yet, so just animate
1fc0	stamp the arrival sprite code on the frame it lands
1fc6	flip the arm-select bits: hand it to a roll arm
1fce	the tile-hold prescaler
1fd2	still holding this tile
1fd8	swap to the other tile of the pair
1fdd	hold the new tile four frames
1fdf	store the prescaler back
1fe5	into the arms' own register bank
1fe6	snap on the offset-0 cell edge; direction code 0
1fe9	one pixel right
1ff0	snap on the offset-15 cell edge; direction code 4
1ff3	one pixel left
1ff6	the barrel's column
1ff9	and its row
1fff	one column in eight is a ladder position
2001	take the ladder detour before the work below
2004	the snap works three pixels off the record's row
2007	re-glue the barrel to the girder slope
200a	put the three pixels back on
200e	commit the slope-corrected row
2011	the two sprite mirror bits
2014	it can take the record over
201a	past the low edge of the playfield?
201c	yes: stamp the leftward step
201f	still short of the high edge?
2021	mid-playfield: just publish the sprite
2025	at the high edge: stamp the rightward step, +96
202f	at the low edge instead
2030	stamp the leftward step, -96
2038	arm the fall: initial vertical velocity -16
2040	arc frame count back to zero
2043	and the arm's sub-state counter
2046	clear both coordinate fractions
204c	no arm-select bit set: the arc arm takes it next
2054	carry the barrel a frame along its arc
2057	probe the girder under it
205b	contact: it has landed on a girder
2061	within eight pixels of X = 0, either side of the wrap?
2065	yes: retire the record
2068	it can take the record over
206e	the step's direction bit
2071	becomes the orientation selector, 0 or 4
2073	the two sprite mirror bits
207a	free the slot
207d	park it at X = 0, so it is not drawn where it died
2083	count one step further into the landing sub-state
208a	first step: decide whether it turns round
208e	second step: bounce it
2091	the whole-pixel half of its horizontal step
2095	select the left-walk arm
209a	a rightward whole pixel: select the right-walk arm
209c	put it on a one-pixel-a-frame walk next frame
20a2	the barrel's kind
20a6	the alternate kind turns round unasked
20a9	point at Mario's row
20af	22 rows of clearance below him
20b2	come to rest well below him: let it carry on
20b5	the whole-pixel half of its horizontal step
20b9	anything but a sub-pixel rightward step goes right
20bf	send it off leftward at one pixel a frame
20c3	reflect the arc: 16*frames minus the launch speed
20ca	a quarter of it: it comes back slower than it arrived
20ce	the damped speed becomes the new launch speed
20d5	restart the arc's frame count
20d8	and clear both coordinate fractions
20e1	send it off rightward at one pixel a frame
20ed	carry the barrel one frame further down
20f0	the freshly stepped row
20f1	the 26-pixel contact re-arm distance
20f3	the row of its last girder contact
20f7	too close to re-probe the girder
20fa	probe the girder under it
20fe	contact: set up the next arc
2101	no contact this frame
2107	within eight pixels of X = 0, either side of the wrap?
210b	still in range, so just animate
210f	free the slot
2112	and stop it being drawn where it died
211b	has it reached the bottom line of the screen?
211d	no: seed it a fresh trajectory
2125	force the sprite code's low two bits to 01
212b	clear the select byte
212e	and the mode byte
2131	a fixed leftward step of one pixel a frame
213b	launch vertical speed 176
213f	start its sub-state counter at one
2149	seed the two step fields by mode and difficulty
214f	remember this row as the contact reference
2153	restart the arc's frame count
2156	and clear both coordinate fractions
2160	the discriminator sits five rows below the barrel
2163	the search key is the barrel's column
2164	one column of the ladder table, 21 entries
2167	does it take the ladder down?
216d	look the column up in the table
2171	only a near-end hit is processed
2172	the paired slot at the other end of the ladder
2175	stamp the row the descent stops on
2178	read the spawn-mode gate
217c	clear: start the descent at once
2182	Mario must have descended past the discriminator
2185	he has not come far enough yet
2186	weight the throttle by difficulty
218b	half the difficulty, plus one
218c	read the rolling random byte
2192	two random bits against that throttle
2193	the draw rejects this attempt
2194	point at the cooked control word
219a	compare Mario's column with the ladder's
219b	standing right on it: the barrel takes it
219e	he is past the ladder
21a1	before it: is Right held, toward it?
21a6	coming toward it: take the ladder
21a9	past it: is Left held, back toward it?
21ab	coming toward it: take the ladder
21af	otherwise a last random gate decides
21b1	the draw says roll on past
21b2	bump the barrel's sprite code
21b5	put the barrel on the ladder-travel arm
21ba	the walk's cursors and slot count are the live set again
21be	sprite X from the barrel's column
21c3	its tile code
21c8	its colour attribute
21cd	sprite Y from the barrel's row
21ee	the demo script: pairs of input byte and duration
21f1	the script cursor
21f5	two bytes per entry
21f7	index the current pair; the page never carries
21f8	this step's input byte
21f9	overwrite the control word: the demo plays itself
21fd	read the hold countdown
21fe	and spend one frame of it
2200	the step is still being held
2202	the duration byte of the pair just finished
2203	reload the countdown from it
2205	step the script on to the next pair
2207	board mask: 50m only
2209	on the other three boards the body below is skipped
220a	frame parity picks which record is serviced
220e	the first object record
2211	its state byte
2215	the second object record
2218	its state byte
2219	hand the record base to the arm
221a	branch through the four-slot table below
2227	the record base the dispatcher pushed
2229	count the dwell timer down
222a	still parked
222e	dwell over: advance the state, setting it moving
2230	point at the object's column
2231	is Mario standing on it?
2236	on a hit, stamp the shared flag set
223a	point at the object's column
223b	is Mario standing on it?
223f	still parked: stamp the shared flag clear
2243	read Mario's row
2246	the reach band is the rows above this one
2248	too low on screen: no hit
224b	is he mid jump or fall?
224f	airborne does not count
2255	is he exactly on the target column?
2256	a hit; the caller runs its own tail
2257	discard the caller's return: unwind two levels
2259	the record base the dispatcher pushed
225a	walk out to the object's per-tick timer
225e	tick it down
225f	the object idles until it underflows
2262	reload the timer
2264	step the counter up: one pixel DOWN the screen
2265	mirror the new position on screen
226a	reached the bottom of its travel?
2271	at the bottom: advance the object's state
2275	point at the object's column byte
2276	hit-test Mario against the column
2279	read Mario's screen row
227c	compare against the climb settle line
227e	at or past the line, check the row parity
2281	point at Mario's screen row
2284	drop him one pixel down the screen
2285	pin the climb pose and take the sprite Y
2288	drop the drawn sprite a pixel to match
228a	row parity: odd rows keep him stepping
228b	odd row -- step him down again
228e	now bit 1 of the row decides the toggle
2295	publish the climb-centring toggle
2299	take the object record's base off the stack
229a	sample the random accumulator
229d	four selected bits -- about one frame in sixteen
229f	not the chosen frame, hold this state
22a0	step the object on to its next state
22a2	take the object record's base off the stack
22a3	walk out to the per-tick countdown at +4
22a7	tick the countdown
22a8	not yet time to move, idle this frame
22a9	reload the countdown
22ab	back to the position counter at +3
22ac	step it down -- one pixel UP the screen
22ad	mirror the position to its sprite
22b0	the top of the object's travel
22b3	not at the top yet, keep going
22b5	the parked value for the dwell field
22b7	back to the dwell field at +1
22b9	park the object
22ba	back to the state byte at +0
22bb	return it to state 0
22bd	read the object's position counter
22be	which of the two object records is this?
22c0	the Y field of the higher sprite slot
22c6	the Y field of the lower slot
22c9	refresh the sprite's Y from the counter
22cb	read the velocity-source mode latch
22cf	latch clear -- pick the magnitude by level
22d2	otherwise the difficulty picks the source
22d5	difficulty 1 indexes entry 0
22d6	vector into the four-arm table below
22e1	read the level
22e6	level 1's magnitude
22ec	level 2's magnitude
22f1	every later level shares this one
22f6	difficulty 1-2: magnitude straight from chance
22f9	store it as the object's step magnitude
22fc	its low bit picks the direction
22fe	odd gives 00, even gives ff
22ff	store the signed direction byte
2303	difficulty 3-4: a random step magnitude
2309	steer the step toward Mario
230c	compare him against the object's column
230f	step right by default
2311	Mario at or right of it -- keep +1
2314	Mario to the left -- step -1 instead
2316	store the toward-Mario direction
231a	difficulty 5: derive both fields from the offset
231d	signed horizontal offset out to Mario
2320	sign fill for Mario on the left
2325	Mario at or right of it -- no sign fill
2326	rotate the offset's top two bits down
232c	store the toward-Mario step code
232f	store the offset-derived step delta
2335	the mover's offset within its 16-pixel cell
2336	selector 1 picks the cell-entry test
233a	otherwise Y only moves at offset 15
233c	mid-cell -- leave Y alone
233d	nudge of one pixel, the other way
2342	selector 1: Y only moves at offset 0
2344	mid-cell -- leave Y alone
2345	nudge of one pixel
2349	Y == 240 is a band-seam rail
234f	Y == 76 is the other rail
2354	a bit of Y picks which way the girder slopes
2359	step Y one pixel against the nudge
235a	hand the corrected Y back
235c	step Y one pixel with the nudge
2360	at the 240 rail, X decides instead
2365	left half of the screen -- Y unchanged
2367	at the 76 rail, only X past 152 shifts
2369	short of the seam -- Y unchanged
236e	scan from the head of the parameter table
2371	search for the first entry matching the key
2373	not found before the count ran out -- a miss
2376	remember where the scan had got to
237b	step out to this entry's paired slot at +0x15
237e	the discriminator names the caller's own end
2380	that end matched -- take the far one
2383	try the slot at +0x2A instead
238c	neither end matched -- resume the scan
238f	take the +0x2A slot
2390	tag 1: the caller started at the near end
2395	tag 0: the caller started at the far end
2396	take the +0x15 slot instead
2399	hand back the slot at the other end
239a	reclaim the scan pointer -- or, on a miss, the return
239c	low byte of the horizontal coordinate
239f	add the low byte of its per-frame velocity
23a8	carry into the high byte
23ae	low byte of the vertical coordinate
23b1	subtract its own per-frame velocity
23bc	frames elapsed since the actor left the ground
23c1	form 2t + 1, the gravity ramp's multiplier
23c6	scale it by eight into a 16-bit gravity term
23d3	add the ramping gravity term
23d4	store the new vertical coordinate
23da	one more airborne frame
23de	read this barrel's orientation countdown
23e2	not the beat -- just store the ticked counter
23e6	shift the vertical-mirror bit out of the code
23ea	collect it as the top bit of the selector
23eb	and the horizontal mirror out of the attribute
23f0	the barrel's current orientation, two bits
23f3	key the lookup with the direction code
23f4	advance the orientation one step
23f7	shift the new mirror bits back in
2401	reload the countdown -- one call in four
2403	store the countdown back
2407	the record's packed pair of 4-bit digits
240a	swap the two digits
240f	the high digit is the whole-number part
2413	the low digit becomes the fraction
2416	the 16-bit operand carried in the record
241c	the fixed-point difference the callers use
241f	start from the far-left verdict
2422	read Mario's column
2425	is he left of the far-left limit?
2427	yes -- the left flag stands
2428	switch to the right-edge verdict
242a	at or past the right edge?
242c	yes -- refuse a rightward step
242d	otherwise no restraint at all
242e	the gate never opens on 50m or 100m
2433	read his screen row
2436	below the top platform -- no restraint
2439	read his column again
243c	past the mid column -- no restraint
243f	left of the top platform's interior wall
2441	the six program bytes the integrity sum covers
2444	checksum seed
2448	sum the six bytes
244c	base of the type-1 attribute array
2451	sum zero -- use that base
2454	a non-zero sum shifts it one byte on
2456	pick the record table for this board
245a	25m's records
2461	50m's records
2468	75m's records
246e	the default table for every other board
2471	base of the type-0 attribute array
2475	records are five bytes long
2478	read the record's type byte
247a	type 0 -- scatter into the first array
247e	type 1 -- into the parallel array
2481	aa ends the walk, the only exit
2484	any other type is skipped whole
2489	first field
248a	into the base of the type-0 array
248e	second field
248f	one stride on
2492	step over the record's unused byte
2494	third field
2495	two strides on
2498	on to the next slot
249f	first field
24a0	into the base of the type-1 array
24a4	second field
24a5	one stride on
24a8	step over the record's unused byte
24aa	third field
24ab	two strides on
24ae	on to the next slot
24b4	the barrel's screen row
24b7	has it reached the bottom row?
24b9	not down yet -- leave it running
24ba	its column
24bd	right of the drum's band?
24c0	left of the band?
24c3	the barrel's kind byte
24c7	ordinary barrel -- just free the slot
24ca	bits 0 and 1: run the hazard AND arm a fire
24cf	the value that frees the record below
24d0	clear the record's active flag
24d3	and blank the column it died in
24d6	the impact sound line
24d9	assert it for three frames
24db	drop the return: the publish returns in its place
24dc	the one-shot mode latch
24e0	already set -- just publish the sprite
24e4	the first retirement switches the mode on
24e7	publish the blanked sprite, and return
24ea	board mask: 50m only
24ec	closed on any other board -- skip the whole body
24ed	spawn one if one is due
24f0	move them, cull the ones that ran out
24f3	the six 50m object records
24f9	and their six four-byte sprite records
24fc	is this record live?
2500	dormant -- step past its sprite slot untouched
2503	the object's column
2508	its sprite
250d	its colour and flip attribute
2512	and its row -- it is on screen this frame
2517	on to the next record; the stride came back from the row advance
251c	leave the slot showing whatever the cull left there
2523	the spawn cooldown
2528	still cooling down -- just tick it and stop
252b	is a spawn actually being asked for?
252f	nothing asked -- nothing to do
2535	hunt the six records for a free slot
2539	a free slot has this bit clear
2544	every slot busy -- no spawn this pass
2545	roll the seed to place the new one
254a	put it on the upper row by default
254e	a low roll sends it to the lower row
2551	otherwise object 2's heading decides
2555	not that way -- re-roll, just for the side
2558	the lower row
255c	object 3's heading picks the side
2560	start it at the low end of its travel
2567	or the high end
256e	a second roll, this time only for the side
2576	bring the record to life
257a	its sprite
257e	its hit box: eight across
2582	and three down
2588	no other may spawn for 124 frames
258c	the request is consumed
258f	tick the cooldown -- or, from the spawn path, the spin counter
2591	the same six records
2595	the record stride, which the caller reuses after this returns
259a	only live records move
25a1	the object's column
25a7	within seven of column zero, wrapping through it?
25a9	it has run off the end -- retire it
25ac	which row it was spawned on
25b1	the upper row's object splits at mid-screen
25b4	everything else rides object 3's step
25b8	move it
25c1	the exact middle of its travel
25c3	it reached the middle -- retire it
25c6	past the middle, object 2's step
25cc	short of it, the mirror of that step
25d0	move it
25d6	retiring: walk to this record's sprite slot
25db	how many records in, four sprite bytes each
25e8	free the record
25eb	blank the column it died in
25ee	and blank its sprite, so it leaves the screen
25f2	board mask: 50m only
25f4	closed on any other board -- skip the body
25f5	conveyor object 1's step driver
25f8	object 2's
25fb	object 3's
25fe	carry Mario along his conveyor row
2602	read the frame counter
2606	odd frame -- skip the turnaround timer
2609	object 1's reversal timer
2610	reload the full period
2612	point at the step-direction latch
2613	flip which way the object travels
2616	object 1's step-direction latch
2619	reduce it to a 0 / +-1 step
261c	publish the step the mover reads
2622	only every 32nd frame animates
2627	object 1's mirrored sprite-code pair
262b	advance the pair one walk frame
262f	object 2's step-direction latch
2632	read Mario's screen row
2635	is he high on the screen?
2637	yes -- force this object's step negative
263a	read the frame counter
263e	odd frame -- skip the timer
2641	back to object 2's reversal timer
2646	reload object 2's period
2648	on to the step-direction latch
2649	reverse which way it travels
264c	object 2's step-direction latch
264f	reduce it to a 0 / +-1 step
2652	publish the positive-going step
2655	negate it
2657	publish the other polarity too
265a	read the frame counter
265f	animate only on every 32nd frame
2660	the reversal timer doubles as arm select
2661	object 2's mirrored sprite-code pair
2665	advance the pair one walk frame
2668	drop the horizontal-flip bit
266d	re-stamp the pair's low cell
266f	is it already stepping negative?
2674	force the latch negative
2679	read the frame counter
267d	odd frame -- skip the timer
2680	object 3's reversal timer
2687	reload object 3's period
2689	on to the step-direction latch
268a	reverse which way it travels
268d	object 3's step-direction latch
2690	reduce it to a 0 / +-1 step
2693	publish object 3's step
2696	read the frame counter
269b	animate only on every 32nd frame
269e	object 3's mirrored sprite-code pair
26a2	advance the pair one walk frame
26a6	step to the pair's low counter
26a7	the caller's direction-select byte
26a9	select bit set -- run the mirrored arm
26ad	count the low counter up
26ae	past the last of its three frames?
26b3	wrap back to the first
26b6	the mirrored counter sits four bytes on
26bb	count that one the other way
26bc	past the end of its three frames?
26c1	wrap it, mirror bit set
26c6	count the low counter down
26c7	below the first of its three frames?
26cc	wrap round to the last
26cf	the mirrored counter, four bytes on
26d4	count that one the other way
26d5	past the end of its three frames?
26da	wrap it, mirror bit set
26de	which way is it travelling now?
26e3	it was negative -- make it positive
26e6	it was positive -- make it negative
26e9	read the frame counter
26ee	even frame -- a zero step, the channel holds
26ef	the latch's sign picks the direction
26f8	write the unit step back and hand it out
26fa	board mask: 75m only
26fc	closed on any other board -- skip the body
26fd	read Mario's screen row
2700	off the bottom of the display?
2702	yes -- that kills him
2705	read the level
2709	read the frame counter
270c	past level 1 -- take the faster cadence
270f	level 1 services one frame in four
2713	this frame runs the lift-ride machine
2716	and this one the board objects
2719	the other two frames idle
271b	alternate every frame, no idle at all
271e	run the lift-ride machine
2722	step every active object one pixel
2725	spawn a new one on the cadence
2728	six records to publish
272a	16 bytes per object record
272d	the six sprite records that draw them
2730	the object array
2734	the object's X
2737	into the sprite record's first byte
273b	the object's Y
273e	into the sprite record's fourth byte
2740	on to the next object record
2745	the lift flag: is he riding one?
2749	no -- nothing to carry
274a	is he airborne?
274e	yes -- carry him only on a frame he is standing
274f	read his column
2752	left of both lift columns
2757	in the rising column -- carry him up
275c	between the two columns
2761	in the descending column -- carry him down
2767	clear the lift flag
276b	and start him falling
276f	read Mario's screen row
2772	has he risen past the top limit row?
2774	yes -- the ride kills him
2777	one pixel up the screen
277b	mirror it into his sprite record's Y
2780	clear the alive flag -- he dies here
2783	and the lift flag with it
2787	read Mario's screen row
278a	reached the bottom of his run?
278c	yes -- the ride kills him
278f	one pixel down the screen
2793	mirror it into his sprite record's Y
2797	six records to walk
2799	16-byte stride -- the spawn walk reuses it
279c	the object array
27a0	skip an inactive slot
27a7	bit 3 of the state picks rising or falling
27ab	clear -- this one is falling
27b1	rising: one pixel up the screen
27b5	reached the landing row?
27ba	snap it to the landing column
27be	clear bit 3, so the next pass falls
27c2	on to the next record
27ca	falling: one pixel down the screen
27ce	off the bottom of its travel?
27d3	deactivate the slot
27da	the spawn-cadence timer
27df	still cooling down -- just tick it
27e2	six slots to try
27e8	look for a free slot
27f1	on to the next slot
27f3	every slot busy -- retry next pass
27f4	claim the slot
27f8	seed its column
27fc	and its row, near the bottom of the screen
2800	state 8: bit 3 set, so it starts rising
2804	reload the cooldown
2806	tick the caller's byte down by one
2808	Mario's record is the reference point
280c	read his screen row
2810	half-extents: 4 across and 7 down
2813	ask this board's collision handler
2817	nothing overlapped him
2818	a hit reports 1; one less is 0
2819	clear the alive flag -- he dies
281d	the hammer pair: two records
2826	which one is in play?
2831	no hammer in play -- nothing to test
2832	the hammer's own row
2835	and its hit box, re-stamped each frame from the swing pose
283b	what is the hammer touching?
283f	it struck nothing this frame
2840	raise the hit-effect latch: play is suspended
2843	the count the sweep started with
2846	less the ones still to go: which record was struck
284a	the stride the board's sweep was walking
284e	and the array it came from
2853	Mario's record is the reference point
2857	read his screen row
285a	probe twelve pixels below him
285d	read the control word
2860	is left or right being held?
2862	the standing search window
2868	a wider window across while he moves
286b	run this board's overlap sweep
286f	read the current board
2872	the tolerance pair, for the handler to pop
2873	vector through the per-board table below
2880	recover the per-axis tolerances
2881	ten barrel records
2884	stamp the count, for index recovery
2887	stride between barrel records
288a	the barrel array
288e	first sweep -- a hit unwinds past here
2891	five fire records
2894	stamp this sweep's count
2899	the fire array
289d	second sweep
28a0	one record: the board's fixed hazard
28a3	stamp this sweep's count
28a8	the oil drum
28ac	third sweep
28b0	recover the per-axis tolerances
28b1	five fire records
28b4	stamp the count, for index recovery
28ba	the fire array
28be	first sweep -- a hit unwinds past here
28c1	six of this board's travelling objects
28c4	stamp this sweep's count
28c9	the 50m moving-object array
28cd	second sweep
28d0	one record: the board's fixed hazard
28d3	stamp this sweep's count
28dc	third sweep
28e0	recover the per-axis tolerances
28e1	five fire records
28e4	stamp the count, for index recovery
28ea	the fire array
28ee	first sweep -- a hit unwinds past here
28f1	ten spring records
28f4	stamp this sweep's count
28f9	the spring array
28fd	second sweep, only reached on a miss
2901	recover the per-axis tolerances
2902	seven fire records on this board
2905	stamp the count, for index recovery
290b	the fire array
290f	the single sweep
2913	save the array base for the exit
2915	skip an inactive record
291c	the reference point on the first axis
291d	distance out to this record
2923	take it unsigned
2926	inside the base window?
2927	yes -- try the other axis
292a	otherwise allow the record's own extra span
292d	still outside -- this record misses
2930	the reference point on the second axis
2933	distance out to this record
2939	take it unsigned
293b	inside the base window?
293f	otherwise the record's own extra span
2942	still outside -- this record misses
2945	both axes overlap -- report a hit
2949	step over the caller's return, skipping it
294c	on to the next record
2950	the list is exhausted -- no overlap
2954	board mask: 25m, 50m and 100m carry hammers
2956	closed on 75m -- skip the body
2957	is Mario touching either hammer?
295a	publish the touch; a miss clears it
295d	turn a touch into 0x40
295f	hold the pickup sound line for 64 frames
2962	which record did the search match?
2964	nothing overlapped -- nothing to mark
2965	a residue of 1 means the second record
296a	mark the first hammer as the one in play
296f	mark the second hammer instead
2974	Mario's record supplies the reference X
2978	read his screen row
297c	allow 8 on the row and 4 across
297f	the two hammer records
2981	16 bytes apart
2984	the hammer pair
298c	the record the fire driver is walking
298f	step out to the record's position pair
2993	the fire's column
2996	twelve pixels below it -- the ground beneath
299a	find the tile that contains that point
299d	read the tile there
299e	below the ground band -- not ground
29a3	within the band, the low nibble decides
29a5	8 or more is outside it too
29aa	still on ground -- keep the fire walking
29ac	the ground has ended -- turn the fire round
29af	board mask: 75m only
29b1	closed on any other board -- skip the body
29b2	Mario's record is the reference point
29b6	read his screen row
29ba	allow 8 on the row and 4 across
29bd	does he touch any of the six objects?
29c1	no contact -- nothing to resolve
29c4	the record count the search started with
29c6	less its residue: the matched record's index
29ca	walk out to that record
29d0	the object's own row
29d3	its contact line sits four above it
29d6	where he was before this frame's motion
29dc	not clearly above the line -- try below
29df	he lands: a standing height above the line
29e2	place him there
29e8	raise the just-repositioned one-shot
29eb	skip the caller -- the handler above resumes
29ee	where Mario was before this frame's motion
29f1	clearance for the below-the-line test
29f3	against the object's contact line
29f4	clearly below it -- Mario is killed
29f7	route selector: airborne horizontal speed
29fb	his X, the value both routes snap
29fe	no speed: take the sibling snap arm
2a01	reach the right edge of his 8-pixel cell
2a03	and step back to its middle
2a08	the other route to the same snapped X
2a0e	side-on contact: put him in the cell middle
2a11	so the sprite follows him
2a14	report the contact
2a16	0 tells the airborne handler to keep him falling
2a18	discard the caller's return so it is skipped
2a1c	struck from below -- Mario dies
2a22	six records in this board's object array
2a24	16 bytes apart
2a27	the array to search
2a2b	does Mario overlap any of the six?
2a2f	the object's X
2a33	the object's Y
2a36	probe 4 pixels below it
2a39	keep the probe pixel; the lookup destroys it
2a3a	find the tilemap cell under the probe
2a3d	recover the probe pixel
2a3e	the tile the object is over
2a3f	below the girder band: nothing to stand on
2a41	report no contact
2a46	a low nibble of 8+ is the tile pair's far half
2a4b	re-read the tile unmasked
2a4c	the plain 0xC0 tile is not a girder surface
2a51	0xB0-0xBF: surface one pixel above the cell
2a56	0xC1-0xCF: offset is the nibble less 9
2a5b	0xD0-0xDF: offset is the nibble less 1
2a60	0xE0-0xEF: the nibble less 9 again
2a65	the nibble less 1 -- this cell's surface row
2a69	surface sits one pixel above the cell edge
2a70	the nibble less 9 -- this cell's surface row
2a73	the probe's own row
2a74	rounded back to its 8-pixel cell boundary
2a76	plus the slope offset: the girder surface
2a77	has the object reached it?
2a78	surface above the probe -- it has landed
2a7b	report no contact
2a7d	undo the 4-pixel probe nudge
2a7f	snap the object up onto the girder
2a82	report contact
2a85	footing is not in question while on a ladder
2a8a	nor while he is already in the air
2a8f	nor while an edge reposition is running
2a95	foot probe: 3 pixels back along his X
2a9b	and 12 along his Y
2aa1	keep the probe pixel for the slope decision
2aa2	the tilemap cell just under his foot
2aa6	the tile he is standing on
2aa7	not a girder tile at all
2aa9	the ground may be angled or gone
2aae	a low nibble of 8+ means it is not flat
2ab3	flat girder underfoot: nothing to do
2ab4	the probe's offset within its tile
2ab7	column-aligned: no edge to catch him
2aba	one tilemap row
2abd	step to the cell one row back
2abf	the tile there
2ac0	no girder there -- the ground has run out
2ac7	a far-half tile is not solid ground either
2acc	girder found: he keeps his footing on the slope
2acf	raise the one-shot that launches the fall
2ad3	his X, the value each mover adds its step to
2ad7	which platform row is he standing on?
2ada	the object-1 row
2adf	the object-2 row
2ae4	the object-3 row
2ae9	on no moving row: he is not carried
2aea	that row's published drift step
2aed	carry him by it
2af0	that row's published drift step
2af6	Mario's X picks the sign of this row's step
2af9	the positive-drift shadow
2afc	far-right half of the range: drift positive
2aff	otherwise the negative-drift shadow
2b02	new X = drift step + prior X
2b03	move Mario
2b06	and the sprite record that draws him
2b09	test the new X against the edges
2b10	off the far right: nudge one pixel back
2b14	at the left, or in band: nudge one right
2b17	blocked: leave him where the step put him
2b18	pull him back left (the sprite keeps the old X)
2b1a	push him right
2b1c	the probe works off Mario's own record
2b20	run the descent probe
2b23	then the board-gated object-collision check
2b27	hand the airborne handler a zeroed result
2b29	25m takes the single-point probe below
2b2d	every other board uses the two-point form
2b30	probe point: straight under Mario
2b34	seven pixels below his feet
2b3a	classify the tile there
2b3e	nothing landable: abandon the walk
2b42	how far the probe sits past the surface
2b43	four pixels or more is too far to land
2b49	stand him seven above the surface
2b4b	land Mario
2b50	report the landing
2b51	drop a return level: the walk is over
2b53	first probe: 3 pixels back along his X
2b59	and seven below his feet
2b5f	classify the tile there
2b62	surface found but not reached: snap his column
2b67	second probe, seven further along X
2b6c	classify that point too
2b70	nothing under either: he keeps falling
2b74	no result this pass
2b78	drop a return level and abandon the walk
2b7a	route selector: airborne horizontal speed
2b7e	the X both routes snap
2b81	no speed: the sibling snap arm
2b84	reach the right edge of his 8-pixel cell
2b86	and step back to its middle
2b8b	the other route to the same snapped X
2b91	put Mario on the snapped column
2b94	so the sprite jumps there this frame
2b97	report the accept
2b99	drop a return level: the walk is over
2b9b	keep the pixel; its column is the reference
2b9c	the tilemap cell under the probe pixel
2ba0	the tile there
2ba1	below the surface band: reject
2ba8	the tile pair's far half is no surface
2bad	re-read the tile unmasked
2bae	the plain 0xC0 tile is excluded
2bb3	0xB0-0xBF: the silent boundary
2bb8	0xC1-0xCF: offset is the nibble less 9
2bbd	0xD0-0xDF: offset is the nibble less 1
2bc2	0xE0-0xEF: the nibble less 9 again
2bc7	the nibble less 1 -- this band's offset
2bcd	the nibble less 9 -- this band's offset
2bd0	the probe's own column
2bd1	rounded down to its 8-pixel column
2bd3	plus the band offset: the surface boundary
2bd4	the resolver reads the boundary from here
2bd5	a hit only if it lands left of the probe
2bd9	reject: nothing landable here
2bdc	the silent boundary, one left of the column
2be1	where he was before this frame's motion
2be4	measured against the record's current Y
2be7	and the probe's own row
2be8	against the surface boundary
2be9	exactly on it: he has landed
2bec	still clear of the tile: keep falling
2bf0	stand him seven above the surface
2bf2	land Mario on this tile
2bf8	report still airborne so the walk goes on
2bfd	report the landing
2c00	drop two return levels: the walk is over
2c03	board mask: 25m only
2c05	skip the routine on the other boards
2c06	and while Mario is dead
2c07	the cluster's in-progress latch
2c0b	one already went out this pass
2c0c	the live bonus is what paces the throws
2c10	no bonus left: nothing to schedule
2c12	the board's starting bonus
2c15	one notch short of it
2c18	the first throws take the stepped-value route
2c1b	the slot-claim mode byte
2c20	bit 1 set: the clear-then-mode-3 entry
2c23	the countdown's length is the difficulty
2c27	phase test on the frame counter
2c2c	match the phase against the countdown
2c30	harder boards match more phases, so throw faster
2c32	no match this frame
2c33	half the starting bonus
2c39	past halfway: fire on every matching frame
2c3c	earlier, fire only on odd spin-counter frames
2c41	a 1-in-16 coin flip picks the claim mode
2c46	15 of 16: the mode-3 entry
2c49	1 of 16: mode 1
2c4b	record the claim mode
2c4e	the scratch copy sits one above it
2c4f	stash the mode byte in engine scratch
2c54	raise the release-armed flag
2c57	the bonus value this event is scheduled at
2c5b	not yet: only the two scratch writes happen
2c5c	schedule the next event eight notches down
2c64	look for a free record in the object array
2c67	five of them
2c6b	one free: tag the next barrel
2c71	all five in use: no tag
2c72	the slot-claim mode byte
2c75	bit 7 selects the alternate barrel kind
2c77	the mode value in the low bits survives
2c7b	step the caller's value back up
2c7e	on the mark: claim with mode 1
2c81	otherwise mode 2
2c87	wipe it, so nothing stale carries over
2c8a	ask for the release with mode 3
2c8f	board mask: the girder board only
2c92	and only while Mario is alive
2c93	is a barrel already on its way out?
2c97	then only step its release animation
2c9a	is a release armed?
2c9e	nothing armed: nothing to place
2c9f	the ten barrel records
2ca6	the count doubles as the slot index
2ca8	this record's state byte
2cac	bit 0: already rolling
2cb0	free: take this record
2cb7	all ten in use
2cb8	publish the claimed record
2cbc	mark it occupied so the next scan skips it
2cc2	ten minus the count is the record's index
2cc6	times the 4-byte sprite-record stride
2cc8	the sprite group the barrels draw into
2ccc	barrel k renders into sprite slot k
2cd1	latch: a barrel went out this pass
2cd4	task: take one notch off the bonus readout
2cdd	charge the release -- on 25m the bonus falls per barrel
2ce3	bonus exhausted: start the expiry sequence
2ce6	the bonus after the charge
2ce7	below four, retire one decoration sprite a notch
2cec	the four-record sprite group
2cf5	zeroing a record's X takes it off the display
2cf6	the rolling barrel's sprite code
2cfa	and its palette
2cfe	kind 0: rolls along the girders
2d02	bit 7 selects the barrel kind
2d06	clear: keep the rolling preset
2d09	the dropping barrel's sprite code
2d0d	a different palette, so the two look apart
2d11	kind 1: descends with its X pinned
2d18	the frame gate -- the body acts once in 24
2d1a	reload the gate for the next cycle
2d1c	the animation sub-counter
2d20	zero: just take the next waypoint
2d24	the animation table, 40 bytes per record
2d27	bit 0 picks which record index
2d2e	clear: one record earlier
2d36	index times forty
2d3b	copy it into the sprite-object block
2d41	step the sub-counter
2d42	still running: take the next waypoint
2d47	last record: act again on the next frame
2d4a	the same bit 0 picks the ending
2d4e	set: restart the one-waypoint table
2d51	reload the path cursor
2d54	this waypoint's X byte, flag bit and all
2d55	the barrel being moved
2d59	the sprite slot it publishes into
2d5d	0x7F ends the path
2d62	keep the flag bit
2d63	strip it off to get the sprite X
2d66	the barrel's own sprite code
2d69	the waypoint asks for the next frame
2d6e	flip the two animation bits
2d71	publish the sprite code
2d72	and keep it, so the flip persists
2d79	the barrel's palette, copied straight through
2d7b	the pair's second byte is the sprite Y
2d7f	advance the cursor past this waypoint
2d83	the one-waypoint path
2d86	restart the walk at its head
2d8c	rewind to the head of the four-waypoint path
2d92	the record's select byte
2d96	bit 0 chose which path was walked
2d9d	clear: select 0
2da1	and the mode bit that starts it rolling
2da5	the barrel is running now, not just claimed
2dae	clear the record's motion sub-block
2dbd	clear the went-out latch
2dc0	and the armed latch
2dc3	the sprite's final X...
2dc4	...becomes the barrel's own X
2dca	and its final Y...
2dcb	...likewise
2dce	reload the sprite-object block from its template
2dd4	aim at the block's Y fields
2dd7	and lift every record four pixels
2ddb	board mask: 50m and 100m
2dde	and only while Mario is alive
2ddf	the period narrows as difficulty rises
2de3	clear carry so the halving shifts in a zero
2de4	steps = (difficulty + 1) / 2
2de6	50m gets one extra step, so it fires twice as often
2dee	the trigger mask, seeded
2df0	the first fold brings in a set bit, giving 0xFF
2df1	fold one more low bit away per step
2df2	and clear carry so later folds bring in zeros
2df6	fire on the frames that land zero under the mask
2dfd	raise the insert request
2e00	and the request that moves with it
2e04	board mask: 75m only
2e07	and only while Mario is alive
2e08	the ten spring records
2e0c	and their paired sprite records
2e10	one pass per record
2e12	is this slot live?
2e16	no: the spawn arm fills it
2e19	once every sixteen frames...
2e21	...flicker the drawn sprite
2e29	the spring's state
2e2c	state 4 is the retire arm
2e31	travel: X advances a fixed two pixels a frame
2e37	the walk pointer into its height string
2e3d	the next signed height delta
2e3f	the terminator wraps the bounce
2e45	the delta is ADDED to Y -- this is the bounce
2e4b	store the walk pointer so the arc continues
2e51	has it crossed to the far side?
2e59	and did the height string just wrap?
2e5f	both: hand the spring to its retire state
2e64	silence the bounce sound line
2e69	and play the drop sound for three frames
2e6c	draw the object where it now is
2e78	object records are 16 bytes apart
2e7d	sprite records are 4
2e81	on to the next of the ten
2e84	the retire arm steps Y three a frame
2e8c	off the bottom of its travel?
2e91	retire it: X zeroed, so it stops being drawn
2e95	and it stops being processed
2e9c	rewind the walk to the string base
2ea1	play the wrap sound for three frames
2ea7	is a spawn pending?
2eab	no: leave the slot empty
2eaf	consume it, so only one slot fills this pass
2eb2	fixed starting height
2eb6	its first state
2eba	the starting column is random
2ebf	spread over a 16-wide window around zero
2ec4	bring the slot to life
2ec8	aim its walk at the height-string base
2ed4	board mask: 25m, 50m and 100m -- never 75m
2ed7	and only while Mario is alive
2ed8	object 1's sprite slot
2edb	and its record
2edf	which of the two hammers is in play?
2ee6	the other hammer's sprite slot
2ee9	and its record
2eed	this frame's offset from Mario
2ef5	is a hammer in his hands?
2efd	in hand now, so no longer merely pending
2f03	switch the background tune to the hammer theme
2f05	the swing's hit box, half-width...
2f09	...and half-height
2f0d	the hammer tile
2f0f	the hammer faces the way Mario faces
2f17	restore his facing bit onto the swing code
2f19	and onto the hammer tile
2f1b	the fixed flag every swing code carries
2f1e	bit 3 alternates the two swing poses
2f26	the alternate pose's tiles
2f2a	and its differently shaped hit box
2f32	this pose sits at a different offset
2f3a	on his facing bit, offset the other way
2f3f	swing to his other side
2f44	stamp the swing tile into Mario's sprite record
2f47	the attribute the record write stores
2f4c	tick the hammer's duration counter
2f53	the low byte wrapped: carry into the high
2f55	512 counts is the hammer's whole life
2f57	not yet: flash and carry on
2f5b	the hammer's time is up
2f5e	it leaves his hands
2f67	minus Mario's X...
2f69	...parks the hammer sprite at the origin
2f6c	give Mario his ordinary pose back
2f72	and deactivate the hammer object
2f76	restore the tune the hammer interrupted
2f7d	the sprite sits at a fixed offset from Mario
2f84	mirror the position into the object record
2f88	the caller's tile code
2f8a	and its attribute
2f8c	the other axis, likewise offset
2f93	mirrored back too
2f97	is a hammer waiting to be picked up?
2f9b	no: draw nothing
2f9c	the pickup box Mario must walk into...
2fa0	...half-width and half-height
2fa4	take Mario's facing bit
2faa	so the waiting hammer faces the way he does
2fac	its attribute
2fae	remember the current tune...
2fb1	...so it can come back when the hammer ends
2fb7	how far the hammer's life has run
2fbb	first half: no flash
2fbe	the flash runs off the frame counter
2fc1	eight frames on, eight off
2fc3	off half: keep the colour
2fc6	on half: force the sprite's colour
2fcb	board mask: the three timed boards, not 25m
2fd1	one tick off the current bonus period
2fd2	period still running
2fd5	post this period's deferred work...
2fd8	...and request a board object
2fdb	task: take one notch off the bonus readout
2fe1	reload the tick for the next period
2fe8	step the on-screen bonus down one
2fe9	still positive: the board keeps its bonus
2fec	bonus exhausted: start the expiry sequence
2ff0	the pixel's column coordinate
2ff3	divide by eight -- a rotate, so low bits wrap up
2ff4	and are masked off, leaving five column bits
2ff7	the other coordinate
2ff8	complemented: the game's own addressing is mirrored
2ff9	drop the sub-cell bits
3003	scale the row up to 32 cells per row
3004	the tilemap page
3007	base + row*32 + column: the cell holding the pixel
3009	keep the input for the exit test
300a	bit 0 of the input picks the family
300e	this family's first packed byte
3011	bit 2 picks within the family
3015	the other packed byte of this family
301c	0x93 is used as 0x90 -- fields 0, 0, 1, 2
3022	the other family's first packed byte
3029	its second packed byte
302b	only this family adjusts the selector
3033	walk the packed byte one 2-bit field on
3037	stop on the field matching the selector
3038	no match yet -- 0x90 has no 3, so this can hang
303e	the field AFTER the match is the answer
3042	under 3: return it with carry set
3043	a 3 takes the two-stage exit on the input
3046	still counting: report 3
3047	exhausted: report 4
304a	minus one tilemap row -- the slide's step
304d	which cell of the strip moves this call
3053	the first of the two cell columns
3056	slide that cell one row up
3059	the strip's other column, two rows away
3062	step the index down for the next call
3064	source = base plus the caller's index
3065	read the byte to be moved
3066	destination = source plus the displacement
3067	drop the copy at the displaced address
3069	tick the sub-state timer; nothing else until it expires
306a	the word names whichever step is armed
306d	advance that sequence one step
306f	the private 1-in-8 animation phase counter
3072	bump it on every call
3076	seven calls in eight stop here
3077	the Y byte of the first of the ten records
307a	minus four: scroll the whole group up 4 pixels
307c	add it into all ten Y bytes; leaves the stride at 4
307d	mask: bit 7 the flip, bit 0 the tile's low bit
307f	code byte of record 0 -- the pair 0 and 1
3082	toggle flip and tile bit in both
3085	code byte of record 5 -- the pair 5 and 6
308b	fresh entropy for the coin flip below
308e	keep only the flip bit of the fresh value
3090	record 9's code byte
3094	that sprite's flip toggles on a coin flip
3096	always exactly two bytes
3099	flip the bits the caller's mask selects
309b	step to the second byte by the caller's stride
30a0	base of the 32-slot task ring
30a3	low byte of the next slot to write
30a6	address that slot
30a7	a slot is free only while its opcode's bit 7 is set
30a9	ring full here -- drop the message
30ac	store the message opcode
30ae	and its argument
30b1	did the tail step off the end of the ring?
30b6	it wrapped -- pin it back to the first slot
30b8	publish the advanced tail
30bd	first group: sprite records 20-21
30c2	zero their X byte
30c5	second group: records 32-41
30cc	third group: records 46-56
30d3	fourth group: records 67-71
30d8	tail-clear the last group
30db	the X byte of Mario's sprite record
30de	blank it, parking that sprite at the left edge
30e0	then six more records of the shadow buffer
30e4	walk the LOW address byte only -- the clear stays in one page
30e5	blank this record's field
30e7	step on one record, stride 4
30ed	difficulty paces the pass
30f3	advance each live fire one frame
30f6	gather the five records into sprites
30fa	which frame gate paces the fires
30fd	the table holds only six slots
3101	anything higher shares the last, widest gate
3103	run that gate; its answer is the caller's
3110	the frame counter drives the duty cycle
3113	one bit -- a two-frame cycle
3117	odd frame -- run the fire pass
3118	even frame: unwind past the whole pass
311e	the low three bits -- an eight-frame cycle
3120	the first five phases of eight proceed
3122	in the window -- run the fire pass
3123	otherwise unwind past the whole pass
3129	the low two bits of the frame counter
312b	both set on one frame in four
312d	the other three run the fire pass
312e	on the fourth, unwind past the whole pass
3134	the low three bits of the frame counter
3136	all set on one frame in eight
3138	the other seven run the fire pass
3139	on the eighth, unwind past the whole pass
313c	the first of the five fire records
3141	start the live tally at zero
3144	five records to sweep
3146	the stride between them
3149	the record's occupancy flag
314e	empty slot -- go and see if a spawn is pending
3151	live record: the running tally
3155	count it
315a	flag the fire's sprite attribute on
315d	is Mario swinging a hammer?
3167	hammer up: recolour every live fire
316a	on to the next record
316e	the pending insert request
3171	consume it, honoured or not
3173	the finished tally
3178	something is live -- carry on with the pass
3179	array empty: unwind past the rest of the pass
317c	empty slot: how many are live so far
3181	array already full -- nothing can go in
3184	50m is the only board that caps spawns here
3193	on 50m stop the moment the tally equals difficulty
3194	and leave the request standing for a later frame
3195	is an insert being asked for?
319a	no request -- leave the slot empty
319d	activate the slot
31a0	mark it for the board-keyed insert walker
31a4	consume the request -- one insert per sweep
31ab	count the new fire
31b5	start the sweep index at zero
31b8	one stride BELOW the array base
31bb	where the per-fire body finds its record
31be	re-read it -- a callee may have moved it
31c4	step on to the next record
31c5	publish it before the body is entered
31c8	the record's occupancy flag
31ca	empty slot -- it still costs an iteration
31cd	advance this one fire
31d7	five records to a sweep
31dd	difficulty gates this arming pass
31e2	below difficulty 3 nothing is armed
31e3	take the entropy draw
31e8	only a draw of exactly 1 opens the second gate
31e9	field +0x19 of fire record 1
31ee	stamp mode 2 into it
31ef	the same field of record 3
31f6	the entropy draw's first source
31fd	0, 2 or 3 is the draw itself
31fe	exactly 1 substitutes the frame counter
3202	the record the walk is pointing at
3206	is this record still waiting to be inserted?
320b	not a live fire yet -- the insert walker takes it
320e	the fire's state
3213	the climbing states skip the timers below
3216	which of the two timer ticks this record uses
321b	the dwell-counter arm
321e	reroll the heading
3221	keep the rerolls off a fixed cadence
3226	not a reroll pass -- straight on to the step
322d	a fire back at state 0 has nothing to move
3230	decide about leaving for a ladder
3238	on a ladder -- the vertical arm instead
323b	one pixel along the current heading
323e	has the ground below run out?
3243	at an edge -- undo the step and turn round
3246	re-read the record; the probe may have moved it
324a	the working X after the step
324f	past the low bound -- send it back the other way
3254	past the high bound -- likewise
3257	index into the drawn-Y offset table
325f	the index reloads at 17 when it runs out
3261	store the stepped index
3267	the table the offset comes from
326b	this pass's Y offset
326f	the working X becomes the drawn X
3276	working Y plus the offset becomes the drawn Y
327a	hand the record to the board-keyed insert walker
327e	the other arm: the dwell counter
3281	rejoin past the random gate
3284	the heading that steps the working X down
3286	store the new heading
328c	the heading that steps the working X up
3291	climbing: animate and step the height
3297	re-read the record after the ground probe
32a3	it was heading one way -- reverse it
32a5	and undo the pixel just taken
32a8	store the reversed heading
32ab	re-settle onto the girder slope
32b1	the other heading, reversed the same way
32b3	undo the pixel
32b9	step the table index down one
32bd	which board decides the walker
32c2	25m: the flat-table walk
32c7	50m: its direction-selected twin
32ca	any other board: seed the record from a template
32d6	the record's interval down-counter
32db	still counting -- just step it down
32de	run out: is the position compare armed?
32e3	not armed -- hand on to the periodic timer
32e6	disarm it; the compare happens once
32ea	where Mario's row is now
32f0	against the object's own limit
32f1	Mario short of it -- let the counter drain
32f4	otherwise reload the counter to its maximum
32f8	and hold the object in state 0
32fd	tick the interval down
3300	still running -- hold state 0 and stop
3303	spent: clear the two exit fields
330b	tick the periodic timer
330f	the fire's periodic countdown
3314	still counting -- only the tick below happens
3317	expired: reload 43 ticks
331b	and reset the heading to 0
331f	a coin flip decides the new heading
3323	tails -- leave the heading at 0
332b	the reset just above makes this unreachable
332e	heads -- the other heading
3332	every path ends by ticking the timer down
3336	the arm that can never be entered
333d	the fire's state picks which half runs
3342	already climbing -- just watch for arrival
3347	already descending -- likewise
334a	on foot: the board gate and height guard
334d	the fire's own height
3350	biased the way the table's heights are
3352	the end it is standing on, for the lookup
3353	its X is the key into the ladder table
3356	twenty-one entries to search
3359	the other end of this ladder
335c	the tag says which end it started from
335d	the far end -- set off upward
3360	the height this climb ends at
3363	Mario's row
336a	is the fire's row above Mario's?
336b	level with him or below -- never head down
336c	above him -- start descending
3371	climbing: where the fire has got to
3376	against the height it set off for
337a	not there yet
337b	arrived -- back on foot
3385	an arriving ascent in mode 2 raises its mark
338a	descending: where the fire has got to
3393	not on the destination yet
3394	arrived -- back on foot, and no mark
3399	the height above to climb to
339c	set off up the ladder
33a1	mask: 25m, 50m and 75m -- not the rivet board
33a3	closed on 100m -- skip the height test and carry on
33a4	the fire's height
33a7	against the 89-pixel line
33a9	at or past it -- the climb decision goes ahead
33aa	risen above the line: abandon the climb decision
33ad	the heading the state field carries
33b2	the one state that steps the working X up
33b5	the fire's sprite tile code
33b8	clear the flip bit to face this way
33bd	step the working X down one pixel
33c0	advance the sprite animation
33c3	only the girder board has a slope to settle onto
33c8	anywhere else this tail does nothing
33c9	the fire's X, which the slope is keyed to
33cc	the height to be settled
33d2	one step along the girder slope
33d5	store the settled height back
33d9	the sprite tile code
33dc	set the flip bit for this heading
33e1	step the working X up one pixel
33e4	join the animation step and the slope tail
33e7	advance the sprite animation first
33ea	the object's state
33ef	any state but 8 steps the counter up
33f2	state 8: the sub-timer that paces the down-step
33f6	still running -- only tick it
33f9	reload 2 -- the counter falls once in three calls
33fd	and step the counter down
3401	tick the sub-timer
3405	step the counter up
3409	the per-object animation down-counter
340d	still counting -- the sprite holds this frame
3410	reload 2 -- the sprite steps once in three calls
3414	step the sprite tile code on one frame
341c	only the all-ones low nibble carries on
3422	once every sixteen steps, clear bit 1 of the code
3428	tick the animation counter down
342c	the saved walk pointer, low byte
342f	and high
3436	test the saved pointer for zero
3438	non-zero -- resume where the last pass stopped
343b	a fresh walk: the start of the path table
343e	and stamp the object's starting X
3442	march the X one step this frame
3445	the next entry of the path table
3448	the end-of-table marker finishes the walk
344b	an ordinary entry becomes the object's Y
344f	save the advanced pointer for the next pass
3457	walk finished: clear the animation-state bytes
3466	latch the final X
346c	and the final Y
346f	rewind the pointer -- the next pass reads as fresh
3478	the saved walk pointer, low byte
347b	and high
3482	test it for zero
3484	already walking -- keep the direction it chose
3487	a fresh walk: this twin's own path table
348a	the context byte the direction comes from
3492	bit set: mark the walk forward
3496	and seed the X it starts from
349a	the direction mark
34a2	forward -- march the X up
34a5	the shared tail supplies the Y
34a8	bit clear: mark the walk backward
34ac	with the other starting X
34b3	backward -- march the X down
34be	75m seeds nothing here
34bf	Mario's screen half picks the template
34c7	the template table for one half
34cc	the spin counter picks one of its four entries
34d2	index the two-byte entry
34d4	stamp it as the object's X
34d7	and into the working X beside it
34dc	the second byte is the object's Y
34df	and its working Y
34e3	clear the state
34e6	and the two trailing fields
34ed	the other half's template table
34f3	the first of the five fire records
34f6	and the five sprite records they publish into
34fb	the record's occupancy flag
34fd	empty -- its destination is left untouched
3502	step to the record's X field
3504	X into the sprite record's first byte
3505	plus four lands on the record's sprite tile code
350b	the tile code
350f	the attribute byte
3512	back to the record's Y field
3515	and the Y
3516	on to the next sprite record
3517	and on from the Y field to the next fire record
351e	empty record: step the source past it
3522	and the destination on by one sprite record
3e70	the 100-point award: task argument 1
3e73	and the glyph the popup shows
3e75	shift the next bit of the overlap tally out
3e76	bit clear -- a single overlap, award 100
3e79	argument 3 -- the 300-point award
3e7b	its glyph
3e7e	two at once -- award 300
3e81	argument 5 -- the 500-point award
3e83	its glyph
3e85	three or more at once -- award 500
3e88	the board picks the collision arm
3e8b	stack the caller's bounds word -- the arm lifts it back
3e8c	vector through the table that follows
3e99	lift the bounds word: the search window
3e9b	both scans share one tally
3e9e	ten barrel records
3ea0	the stride between them
3ea3	the barrel array
3ea7	count the ones crowding the probe
3eaa	then the five fire records
3eb0	add them to the same tally
3eb3	the total across both arrays
3eb7	nothing near him -- code 0
3eba	exactly one -- code 1
3ebb	is the total under three?
3ebd	two -- code 3, two bits of the thermometer
3ec0	three or more -- code 7, the top of the scale
3ec3	the record's active flag
3ec7	inactive -- nothing to test
3eca	the probe's first-axis coordinate
3ecb	distance from the record's own position
3ed1	negate on borrow -- the unsigned distance
3ed3	the test is written on distance plus one
3ed4	against the caller's window on this axis
3ed5	inside it -- try the second axis
3ed8	past it: try the record's own extent
3edb	outside that too -- this record misses
3ede	the probe's second-axis coordinate
3ee1	distance from the record's
3ee7	unsigned distance again
3ee9	against the caller's window on this axis
3eea	inside it -- both axes overlap
3eed	past it: the record's own extent
3ef0	outside -- no overlap
3ef7	both axes overlapped -- tally this object
3efa	on to the next record
3f24	the upper cell of the two-tall glyph
3f27	minus one screen row
3f2a	paint the top tile
3f2c	step to the cell below it on screen
3f2d	and the bottom tile
3fa0	50m only; nothing stamped elsewhere
3fa3	then the common board-setup continuation
3fa6	mask bit 1 -- the 50m conveyor board
3fa8	off 50m the gate closes and nothing is stamped
3fa9	two cell pairs to stamp
3fab	the first pair
3fae	the first tile of the motif
3fb1	tilemap columns are two bytes apart here
3fb2	and the second tile
3fb4	the second pair, loaded inside the loop
3fc0	the code byte of Mario's sprite record
3fc3	pin one climb pose, mirror flag clear
3fc5	step over the attribute byte, left untouched
3fc6	leaving a pointer to the record's Y field
