// SPDX-License-Identifier: GPL-3.0-only
// progression — the shipped idiomatic layer plays Donkey Kong through every board transition and the
// level loop. tapes/test_full_progression.lua completes nine boards: L1 25->100,
// L2 25->75->100, L3 25->50->75->100, the wrap to L4, then a hammer grab. Its frames were baked on the
// cycle-driven oracle; the clock-free layer reaches each board on a different frame, so each recipe is
// re-anchored on its board's play start (GAME_SUBSTATE -> 0x0C) and re-run after a death. Test-only
// aids: the entropy pin, and LIVES held at 3 so an unlucky death cannot end the game. The pinned oracle,
// driven the same way, must match the shipped layer on every live RAM cell at every sampled frame.

import nodeTest from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import { Machine, resolveAllIdiomatic } from "../machine.js";
import manifest from "../manifest.js";
import {
  GAME_STATE, GAME_SUBSTATE, BOARD, LEVEL, LIVES, MARIO_HAMMER_ACTIVE,
} from "../idiomatic/names.js";
import { installEntropyPin } from "../../../core/entropy-pin.js";
import { runIdiomaticGame, runCycleFree } from "../../../core/frame-stepped.js";
import { deadStackBelow, firstStackWindowWrite } from "../../../core/equivalence.js";

const ROM_PATH = new URL("../rom/maincpu.bin", import.meta.url);
const ROM_PRESENT = existsSync(ROM_PATH);
const ROM = ROM_PRESENT ? new Uint8Array(readFileSync(ROM_PATH)) : null;
const test = ROM_PRESENT
  ? nodeTest
  : (name, fn) => nodeTest(name, { skip: "skipped: ROM not built — run 'make -C games/dkong rom'" }, fn);

const IN0 = 0x7c00;
const IN2 = 0x7d00;
const PLAY = 0x0c;
const RESCUE = 0x16;
const DEATH = 0x0d;
const FRAMES = 9800;
const LIVES_HELD = 3;

// The tape's schedules, in JS frames (the lua notifier's frame + 1).
function loadTape() {
  const src = readFileSync(new URL("../tapes/test_full_progression.lua", import.meta.url), "utf8");
  const rows = (name) => [...src.split(`local ${name} = {`)[1].split("\n}")[0].matchAll(/\{([^{}]+)\}/g)]
    .map((mt) => mt[1].split(",").map((x) => Number(x.trim())));
  const env = (k) => Number(src.match(new RegExp(`${k}"\\)\\s*or\\s*"(\\d+)"`))[1]) + 1;
  return {
    pokes: rows("POKES").map(([f, addr, val, dur]) => ({ frame: f + 1, addr, val, dur })),
    moves: rows("INPUTS").map(([f, dur, bits]) => ({ frame: f + 1, port: IN0, bits, dur })),
    coin: env("TAPE_COIN_FRAME"),
    start: env("TAPE_START_FRAME"),
    rescues: src.match(/fire\s+--\s+at JS frames: ([\d, ]+);/)[1].split(",").map(Number),
  };
}

/** Frames on which `cell` (read from each sampled state) changes to a value accepted by `want`. */
function entries(states, addrOf, cell, want) {
  const o = addrOf.indexOf(cell);
  const out = [];
  for (let f = 1; f < states.length; f++) if (states[f][o] !== states[f - 1][o] && want(states[f][o])) out.push(f);
  return out;
}

let cycleRun = null;
/** The raw tape on the cycle-driven oracle, the engine its frames were baked on. */
function runTapeOnOracle() {
  if (cycleRun) return cycleRun;
  const tape = loadTape();
  const m = new Machine(ROM, {});
  m.inputTape = [
    ...tape.moves,
    { frame: tape.coin, port: IN2, bits: 0x80, dur: 1 },
    { frame: tape.start, port: IN2, bits: 0x04, dur: 1 },
  ];
  m.pokes = tape.pokes;
  m.runFrames(FRAMES);
  const addrOf = Array.from(m.frames[0], (_, o) => m.stateOffsetToAddr(o));
  cycleRun = {
    tape,
    rescues: entries(m.frames, addrOf, GAME_SUBSTATE, (v) => v === RESCUE),
    playStarts: entries(m.frames, addrOf, GAME_SUBSTATE, (v) => v === PLAY),
    deaths: entries(m.frames, addrOf, GAME_SUBSTATE, (v) => v === DEATH),
  };
  return cycleRun;
}

/** A RAM-reactive driver: recipe k runs relative to the latest play start of board visit k. */
function makeDriver({ tape, playStarts }) {
  const visitOf = (f) => playStarts.findLastIndex((p) => p <= f);
  const anchor = (e) => ({ ...e, k: visitOf(e.frame), off: e.frame - playStarts[visitOf(e.frame)] });
  const moves = tape.moves.map(anchor);
  const pokes = tape.pokes.map(anchor);
  const due = (st, e, f) => st.visit === e.k && st.base !== null && f >= st.base + e.off && f < st.base + e.off + e.dur;
  const st = { visit: -1, base: null, key: "", sub: -1, log: [], visits: [], hammer: null, deaths: 0 };
  st.onFrame = (m, f) => {
    const sub = m.mem.read8(GAME_SUBSTATE);
    const key = `${m.mem.read8(BOARD)}/${m.mem.read8(LEVEL)}`;
    if (m.mem.read8(GAME_STATE) === 3 && key !== st.key) {
      st.visit++; st.key = key; st.base = null; st.visits.push(key);
    }
    if (sub !== st.sub) {
      if (sub === PLAY) st.base = f;
      if (sub === RESCUE) st.log.push(`f${f} rescue ${key}`);
      if (sub === DEATH) st.deaths++;
      st.sub = sub;
    }
    const a = {};
    if (f >= 200 && f < 206) a[IN2] = 0x80;
    if (f >= 300 && f < 306) a[IN2] = 0x04;
    for (const e of moves) if (due(st, e, f)) a[IN0] = (a[IN0] || 0) | e.bits;
    m.io.inputAssert = a;
    for (const p of pokes) if (due(st, p, f)) m.mem.write8(p.addr, p.val);
    const lives = m.mem.read8(LIVES);
    if (m.mem.read8(GAME_STATE) === 3 && lives > 0 && lives < LIVES_HELD) m.mem.write8(LIVES, LIVES_HELD);
    if (m.mem.read8(MARIO_HAMMER_ACTIVE) === 1) st.hammer ||= st.key;
  };
  return st;
}

test("the cycle-driven oracle still completes the tape's boards on its documented frames", () => {
  const { tape, rescues, playStarts, deaths } = runTapeOnOracle();
  assert.deepEqual(rescues, tape.rescues, "the tape no longer rescues on the frames its header documents");
  // Recipe k is anchored on play start k: that needs one play start per board visit, so no earlier death.
  assert.ok(playStarts.length >= 10, `only ${playStarts.length} board play starts on the oracle`);
  assert.ok(deaths.every((f) => f > playStarts[9]), `the oracle run dies before its tenth play start: f${deaths}`);
});

test("the shipped idiomatic layer completes every board, loops the level and grabs the hammer", async () => {
  const mi = new Machine(ROM, { overrides: await resolveAllIdiomatic() });
  installEntropyPin(mi, manifest.entropyPin);
  const sp0 = mi.regs.sp;
  const powerOn = Buffer.from(mi.dumpState());
  const di = makeDriver(runTapeOnOracle());
  const idi = { dumps: [], sps: [] };
  const record = (run) => (m) => { run.dumps.push(Buffer.from(m.dumpState())); run.sps.push(m.regs.sp); };
  const recIdi = record(idi);
  let spMoves = 0;
  const ri = runIdiomaticGame(mi, {
    bootAddr: 0x0000,
    nmiReturnPC: manifest.convergence.idiomatic.nmiReturnPC,
    maxFrames: FRAMES,
    onFrame: (m, f) => { di.onFrame(m, f); recIdi(m); if (m.regs.sp !== sp0) spMoves++; },
  });
  assert.equal(ri.stopError, null, `idiomatic run errored: ${ri.stop}`);
  assert.deepEqual(di.visits, ["1/1", "4/1", "1/2", "3/2", "4/2", "1/3", "2/3", "3/3", "4/3", "1/4"],
    "board/level visits do not follow the ROM's sequence table through the level loop");
  assert.equal(di.log.length, 9, `expected nine board completions, got: ${di.log.join("; ")}`);
  assert.equal(di.hammer, "1/4", "the hammer was never grabbed on 25m at level 4");
  assert.equal(spMoves, 0, `guest SP moved on ${spMoves} frames`);

  const mt = new Machine(ROM, {});
  installEntropyPin(mt, manifest.entropyPin);
  const dt = makeDriver(runTapeOnOracle());
  const tr = { dumps: [], sps: [] };
  const recTr = record(tr);
  const rt = runCycleFree(mt, {
    pollPCs: manifest.convergence.pollPCs, maxFrames: FRAMES, stepBudget: FRAMES * 200000,
    onFrame: (m, f) => { dt.onFrame(m, f); recTr(m); },
  });
  assert.equal(rt.stopError, null, `pinned oracle run errored: ${rt.stop}`);
  assert.deepEqual(di.log, dt.log, "the idiomatic layer completes boards on different frames from the pinned oracle");
  assert.equal(di.deaths, dt.deaths, "the idiomatic layer and the pinned oracle lose different numbers of lives");

  const [lo, hi] = manifest.convergence.stateExclude.stack;
  const addrOf = (o) => mt.stateOffsetToAddr(o);
  const w = firstStackWindowWrite(idi.dumps, powerOn, addrOf, { lo, hi });
  assert.equal(w, null, w && `frame ${w.frame}: stray write into the stack window at 0x${w.addr.toString(16)}`);
  assert.equal(idi.dumps.length, tr.dumps.length, "frame counts differ between the idiomatic layer and the oracle");
  for (let i = 0; i < idi.dumps.length; i++) {
    const dead = deadStackBelow({ lo, hi }, Math.max(idi.sps[i], tr.sps[i]));
    for (let o = 0; o < idi.dumps[i].length; o++) {
      const a = addrOf(o);
      if (idi.dumps[i][o] !== tr.dumps[i][o] && !dead(a)) {
        assert.fail(`frame ${i}: 0x${a.toString(16)} is ${idi.dumps[i][o]} idiomatic vs ${tr.dumps[i][o]} oracle`);
      }
    }
  }
});
