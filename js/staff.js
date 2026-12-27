/**
 * Sonata — Vector Inline SVG Musical Staff Renderer
 * - Pure SVG vector treble & bass clefs (zero Unicode font dependency)
 * - Accepts raw MIDI numbers OR spelled note objects ({ midi, step, acc })
 * - Automatic 2nd-interval notehead offsetting & accidental column staggering
 */

import { CANONICAL_ROOTS, pitchClass } from './theory.js';

const ACC_MAP = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

function normalizeNote(entry, preferFlats = false) {
  if (entry && typeof entry === 'object' && typeof entry.step === 'number') {
    return { midi: entry.midi, step: entry.step, acc: entry.acc || '' };
  }
  const midi = Number(entry);
  const pc = pitchClass(midi);
  const isAcc = pc === 1 || pc === 3 || pc === 6 || pc === 8 || pc === 10;
  let letter, accNum;
  if (!isAcc) {
    letter = CANONICAL_ROOTS[pc].letter;
    accNum = 0;
  } else if (preferFlats) {
    const flatLetter = { 1: 1, 3: 2, 6: 4, 8: 5, 10: 6 }[pc];
    letter = flatLetter;
    accNum = -1;
  } else {
    const sp = CANONICAL_ROOTS[pc];
    letter = sp.letter;
    accNum = sp.acc;
  }
  const octave = Math.floor((midi - accNum) / 12) - 1;
  return { midi, step: octave * 7 + letter, acc: ACC_MAP[String(accNum)] || '' };
}

/**
 * Clean geometric Treble (G) clef centered on G4 (bottomLineY - 10).
 */
function trebleClefSVG(x, bottomLineY) {
  const gY = bottomLineY - 10;
  return `
    <g class="staff-clef staff-clef-treble" data-clef="treble" transform="translate(${x}, ${gY}) scale(0.92)" fill="none" stroke="currentColor" stroke-opacity="0.78" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 3 16 C -2 16 -4 11 -1 8 C 3 5 9 8 8 13 C 7 19 -1 20 -5 14 C -10 7 -7 -4 1 -11 C 6 -16 9 -23 7 -29 C 5 -33 1 -32 0 -27 L 2 24 C 2 28 -1 30 -4 29 C -6 28 -6 25 -4 24" stroke-width="2.1"/>
      <circle cx="-4" cy="24.5" r="2.2" fill="currentColor" fill-opacity="0.78" stroke="none"/>
    </g>
  `;
}

/**
 * Clean geometric Bass (F) clef with dots straddling F3 (bottomLineY - 30).
 */
function bassClefSVG(x, bottomLineY) {
  const fY = bottomLineY - 30;
  return `
    <g class="staff-clef staff-clef-bass" data-clef="bass" transform="translate(${x}, ${fY})" fill="none" stroke="currentColor" stroke-opacity="0.78" stroke-linecap="round">
      <circle cx="0" cy="0" r="3" fill="currentColor" fill-opacity="0.78" stroke="none"/>
      <path d="M -1 -1 C 1 -9 13 -10 14 0 C 15 11 5 21 -4 26" stroke-width="2.6"/>
      <circle cx="20" cy="-4.5" r="1.9" fill="currentColor" fill-opacity="0.78" stroke="none"/>
      <circle cx="20" cy="4.5" r="1.9" fill="currentColor" fill-opacity="0.78" stroke="none"/>
    </g>
  `;
}

export function renderStaffSVG(notes = [], {
  width = 260,
  height = null,
  stacked = true,
  preferFlats = false,
  clef = 'treble'
} = {}) {
  const lineGap = 10;
  const parsed = notes.map(n => normalizeNote(n, preferFlats)).sort((a, b) => a.midi - b.midi);

  function drawFiveLines(bottomLineY, x1 = 16) {
    let lines = '';
    for (let i = 0; i < 5; i++) {
      const y = bottomLineY - i * lineGap;
      lines += `<line x1="${x1}" y1="${y}" x2="${width - 16}" y2="${y}" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>`;
    }
    return lines;
  }

  function drawNotesOnStaff(list, bottomLineY, refStep, baseX, stepX, indexMap = null) {
    const stepToY = step => bottomLineY - (step - refStep) * (lineGap / 2);
    let out = '';

    // Pre-compute 2nd-interval horizontal offsets & accidental columns for stacked chords
    const accCols = [];
    let prevStep = -999;
    let prevShifted = false;

    list.forEach((note, idx) => {
      const xIndex = indexMap ? indexMap.get(note) : idx;
      let cx = baseX + xIndex * stepX;

      if (stacked && note.step - prevStep <= 1 && !prevShifted) {
        cx += 11.8;
        prevShifted = true;
      } else {
        prevShifted = false;
      }
      prevStep = note.step;

      const y = stepToY(note.step);

      // Ledger lines below and above
      for (let l = refStep - 2; l >= note.step; l -= 2) {
        const ly = stepToY(l);
        out += `<line x1="${cx - 10.5}" y1="${ly}" x2="${cx + 10.5}" y2="${ly}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>`;
      }
      for (let l = refStep + 10; l <= note.step; l += 2) {
        const ly = stepToY(l);
        out += `<line x1="${cx - 10.5}" y1="${ly}" x2="${cx + 10.5}" y2="${ly}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>`;
      }

      if (note.acc) {
        let col = 0;
        if (stacked) {
          while (accCols.some(a => a.col === col && Math.abs(a.step - note.step) < 3)) col++;
          accCols.push({ step: note.step, col });
        }
        const ax = (stacked ? baseX : cx) - 14 - col * 10.5;
        out += `<text x="${ax}" y="${y + 4.5}" font-size="13.5" font-weight="650" fill="currentColor" text-anchor="middle">${note.acc}</text>`;
      }

      out += `<ellipse cx="${cx}" cy="${y}" rx="6.3" ry="4.5" transform="rotate(-16 ${cx} ${y})" fill="currentColor"/>`;
    });

    return out;
  }

  if (clef === 'grand') {
    const h = height || 156;
    const trebleBottomY = 62;
    const bassBottomY = 128;
    const baseX = stacked ? width / 2 + 12 : 78;
    const stepX = stacked ? 0 : Math.min(34, (width - 108) / Math.max(1, parsed.length - 1));
    const indexMap = new Map(parsed.map((n, i) => [n, i]));

    const trebleNotes = parsed.filter(n => n.midi >= 60);
    const bassNotes = parsed.filter(n => n.midi < 60);

    return `
      <svg class="staff-svg" viewBox="0 0 ${width} ${h}" width="100%" style="max-width:${width}px;height:auto;" role="img" aria-label="Grand staff notation">
        ${drawFiveLines(trebleBottomY, 20)}
        ${drawFiveLines(bassBottomY, 20)}
        <line x1="20" y1="${trebleBottomY - 40}" x2="20" y2="${bassBottomY}" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
        ${trebleClefSVG(36, trebleBottomY)}
        ${bassClefSVG(32, bassBottomY)}
        ${drawNotesOnStaff(trebleNotes, trebleBottomY, 30, baseX, stepX, indexMap)}
        ${drawNotesOnStaff(bassNotes, bassBottomY, 18, baseX, stepX, indexMap)}
      </svg>
    `;
  }

  const h = height || 112;
  const bottomLineY = 74;
  const isBass = clef === 'bass';
  const refStep = isBass ? 18 : 30; // G2 (bass) vs E4 (treble)
  const baseX = stacked ? width / 2 + 10 : 76;
  const stepX = stacked ? 0 : Math.min(38, (width - 106) / Math.max(1, parsed.length - 1));

  return `
    <svg class="staff-svg" viewBox="0 0 ${width} ${h}" width="100%" style="max-width:${width}px;height:auto;" role="img" aria-label="${isBass ? 'Bass' : 'Treble'} clef staff notation">
      ${drawFiveLines(bottomLineY)}
      ${isBass ? bassClefSVG(30, bottomLineY) : trebleClefSVG(34, bottomLineY)}
      ${drawNotesOnStaff(parsed, bottomLineY, refStep, baseX, stepX)}
    </svg>
  `;
}
