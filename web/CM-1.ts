/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-1 CHORDS: the history of the pitch classes and each chord change. SLOW: a chord guess each 2 seconds with its probability.
 *
 * Why: one module, one repository (CM = Code Module, software only). Used by: SUB MODULE - Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repository is mounted as `SUB MODULE - CM-1.WBSps.ca/`.
 */
import type { AnalysisWindow } from '../../web/engine';
import { NOTE_NAMES, chordOdds } from '../../web/glide';
import { zoom, clamp, LABEL, type Surface } from '../../web/kit';

/** SLOW: the number of windows (0.1 seconds) in each guess. Why: one guess each 2 seconds. */
export const BLOCK = 20;

/** Gives the sum of the pitch classes of the windows [first, end). Why: a SLOW guess uses 2 seconds of chroma. */
export function sumChroma(history: AnalysisWindow[], first: number, end: number): Float32Array {
  const chroma = new Float32Array(12);
  for (let windowIndex = first; windowIndex < end; windowIndex++) for (let pitchClass = 0; pitchClass < 12; pitchClass++) chroma[pitchClass] += history[windowIndex]!.chroma[pitchClass]!;
  return chroma;
}

/**
 * Draws SLOW: one row each 2 seconds, the newest at the top. Each row shows the likeliest chord with its probability as a bar,
 * and the next two smaller below it.
 *
 * Why: the user asked for a slower drawing with a probability (user, 2026-12-04). The rows use the history's own
 * clock, so they stay still.
 */
export function drawGuesses(surface: Surface, history: AnalysisWindow[], end: number): void {
  const { context, width } = surface;
  const rowHeight = Math.max(34, BLOCK * zoom.row);
  const last = Math.floor((end - 1) / BLOCK);
  context.textBaseline = 'alphabetic';
  for (let block = last, top = 2; block >= 0 && top < surface.height; block--, top += rowHeight) {
    const blockStart = block * BLOCK, blockEnd = Math.min(end, blockStart + BLOCK);
    const odds = chordOdds(sumChroma(history, blockStart, blockEnd));
    context.fillStyle = surface.dim; context.fillRect(0, top + rowHeight - 1, width, 1);
    if (!odds.length) { context.fillStyle = surface.ink; context.globalAlpha = 0.4; context.font = LABEL; context.fillText('—', 6, top + 14); context.globalAlpha = 1; continue; }
    odds.forEach((guess, guessIndex) => {
      const big = guessIndex === 0, lineHeight = big ? Math.min(rowHeight * 0.5, 22) : (rowHeight - Math.min(rowHeight * 0.5, 22) - 4) / 2;
      const lineTop = big ? top + 2 : top + 2 + Math.min(rowHeight * 0.5, 22) + 2 + (guessIndex - 1) * lineHeight;
      const barWidth = (width - 120) * guess.probability;
      context.fillStyle = surface.mark; context.globalAlpha = big ? 0.85 : 0.4;
      context.fillRect(110, lineTop + 2, Math.max(1, barWidth), lineHeight - 4);
      context.globalAlpha = big ? 1 : 0.65;
      context.fillStyle = surface.ink;
      context.font = `${big ? 800 : 600} ${Math.round(clamp(lineHeight * 0.8, 8, 18))}px Helvetica Neue, Helvetica, Arial, sans-serif`;
      context.textAlign = 'left'; context.fillText(guess.name, 6, lineTop + lineHeight * 0.8);
      context.font = `600 ${Math.round(clamp(lineHeight * 0.55, 8, 12))}px ui-monospace, monospace`;
      context.textAlign = 'right'; context.fillText(`${Math.round(guess.probability * 100)}%`, 104, lineTop + lineHeight * 0.75);
      context.globalAlpha = 1;
    });
  }
  context.textAlign = 'left';
}

/** Draws 12 pitch-class columns (C … B), lit by their share, and the chord names where they change. Why: the history of CM-1 when SLOW is off. */
export function drawChords(surface: Surface, rows: AnalysisWindow[]): void {
  const { context, width, height } = surface;
  const top = 12, columnWidth = (width * 0.62) / 12, labelLeft = columnWidth * 12 + 6;
  context.font = LABEL; context.textAlign = 'center'; context.fillStyle = surface.ink;
  NOTE_NAMES.forEach((noteName, pitchClass) => context.fillText(noteName, pitchClass * columnWidth + columnWidth / 2, 9));
  rows.forEach((row, rowIndex) => {
    const rowTop = top + rowIndex * zoom.row;
    if (rowTop > height) return;
    let loudest = 0;
    for (const level of row.chroma) if (level > loudest) loudest = level;
    if (loudest <= 0) return;
    for (let pitchClass = 0; pitchClass < 12; pitchClass++) {
      const share = row.chroma[pitchClass]! / loudest;
      if (share < 0.08) continue;
      context.fillStyle = surface.mark; context.globalAlpha = share * share;
      context.fillRect(pitchClass * columnWidth + 0.5, rowTop, columnWidth - 1, Math.max(2, zoom.row));
      context.globalAlpha = 1;
    }
  });
  // The chord's name at its newest step, and a band where it started.
  context.textAlign = 'left'; context.font = '700 11px Helvetica Neue, Helvetica, Arial, sans-serif';
  let rowIndex = 0;
  while (rowIndex < rows.length && top + rowIndex * zoom.row < height) {
    const chord = rows[rowIndex]!.chord;
    let lastRow = rowIndex;
    while (lastRow + 1 < rows.length && rows[lastRow + 1]!.chord === chord) lastRow++;
    if (chord) {
      context.fillStyle = surface.mark; context.globalAlpha = 0.12;
      context.fillRect(labelLeft - 3, top + rowIndex * zoom.row, width - labelLeft + 3, (lastRow - rowIndex + 1) * zoom.row - 1);
      context.globalAlpha = 1;
      if ((lastRow - rowIndex + 1) * zoom.row >= 10) { context.fillStyle = surface.ink; context.fillText(chord, labelLeft, top + rowIndex * zoom.row + 10); }
    }
    rowIndex = lastRow + 1;
  }
}
