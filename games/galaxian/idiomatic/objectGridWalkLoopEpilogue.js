// SPDX-License-Identifier: GPL-3.0-only
// Shared tail of the object-grid column walk (a second entry sharing the tail): restore the grid pointer and
// the count/stride word saved on the stack, advance the pointer's low byte by the row stride, then loop
// back to the walk head while rows remain, else return to the loop caller.
import { routeObjectGridCellDraw } from "./routeObjectGridCellDraw.js";

export function objectGridWalkLoopEpilogue(m, savedHl, savedBc) {
  // The saved grid pointer and count(B)/stride(C) word arrive as the walk head's forwarded locals (the
  // push-free layer never stacks them).
  const savedPtr = savedHl;
  const bc = savedBc;
  const stride = bc & 0xff; // C -- per-row pointer stride
  const count = ((bc >> 8) - 1) & 0xff; // B spent one row by the djnz decrement

  // Advance only the pointer's low byte (ld a,l / add a,c / ld l,a), keeping the page byte.
  const low = (savedPtr + stride) & 0xff;
  const ptr = ((savedPtr >> 8) << 8) | low;
  const bcOut = (count << 8) | stride;

  // Re-seat the pointer/count/accumulator the walk head reads back, then loop while the count holds, else
  // JS-return (no guest ret: the return address was never pushed).
  return (m.regs.hl = ptr, m.regs.bc = bcOut, m.regs.a = low,
    count !== 0 ? routeObjectGridCellDraw(m) : undefined);
}
