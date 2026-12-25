# CM-1.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **CM-1 Chords** | THE KEY AND THE CHORD NOW | [#scanalyzers](https://xtm.wbsps.ca/#scanalyzers) | new module | [web/glide.ts](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca/blob/main/web/glide.ts) |
<!-- /made:top -->

**CM-1 CHORDS**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 3 units wide: the key (Krumhansl-Schmuckler over the last ≈ 20 s), the chord now: the 12 pitch classes lit by their share; each chord where it holds. SLOW (a key, remembered): a chord guess each 2 s, the likeliest three with their probabilities (the screen: the first and its %).

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the CM-1 Chords" height="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: SCANALYZERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number CM-1 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#scanalyzers](https://xtm.wbsps.ca/#scanalyzers).

1. HOLD input key 1 to open the list.
2. PICK a source with music.
3. PUSH SLOW for a guess every two seconds.
4. TURN the wheel to see older sound.
5. PUSH twice on the window to see now.
6. WATCH the screens: the key, then the chord.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| Left screen | the key, from about the last 20 s |
| Right screen | the chord now; with SLOW the likeliest chord and its probability |
| SLOW | one chord guess every 2 s, the likeliest three with their probabilities; the browser remembers it |
| The history | the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom. Double click: back to now |

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `const BLOCK` | [web/CM-1.ts](web/CM-1.ts) | SLOW: the number of windows (0.1 seconds) in each guess. |
| `sumChroma(history, first, end)` | [web/CM-1.ts](web/CM-1.ts) | Gives the sum of the pitch classes of the windows [first, end). |
| `drawGuesses(surface, history, end)` | [web/CM-1.ts](web/CM-1.ts) | Draws SLOW: one row each 2 seconds, the newest at the top. |
| `drawChords(surface, rows)` | [web/CM-1.ts](web/CM-1.ts) | Draws 12 pitch-class columns (C … B), lit by their share, and the chord names where they change. |
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// Two seconds of a 440 hertz tone, drawn as CM-1 draws its history.
import { ScanEngine } from '../../web/engine';
import { sized } from '../../web/kit';
import { drawChords } from '../web/CM-1';

const engine = new ScanEngine(); // it needs no page: it runs in a worker or a test too
for (let at = 0; at < 96000; at += 1024) {
  const block = Float32Array.from({ length: 1024 }, (_, sampleIndex) => 0.2 * Math.sin((2 * Math.PI * 440 * (at + sampleIndex)) / 48000));
  engine.push(block, block, 48000); // left, right, the sample rate
}
const surface = sized(document.querySelector('canvas')!); // null while the canvas has no size
if (surface) drawChords(surface, [...engine.history].reverse()); // the newest window first
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Scanalyzers.WBSps.ca/CM-1.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder.
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md).
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-1.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) as `CM-1.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
