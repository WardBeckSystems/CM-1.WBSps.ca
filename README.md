# CM-1.WBSps.ca

**CM-1 CHORDS**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 3 units wide: the key (Krumhansl-Schmuckler over the last ≈ 20 s), the chord now: the 12 pitch classes lit by their share; each chord where it holds. SLOW (a key, remembered): a chord guess each 2 s, the likeliest three with their probabilities (the screen: the first and its %).

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Controls

| Control | What it does |
|---|---|
| Left screen | the key, from about the last 20 s |
| Right screen | the chord now; with SLOW the likeliest chord and its probability |
| SLOW | one chord guess every 2 s, the likeliest three with their probabilities; the browser remembers it |
| The history | the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom. Double click: back to now |

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-1.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) as `CM-1.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
