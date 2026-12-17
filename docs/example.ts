/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
// Two seconds of a 440 Hz tone, drawn as CM-1 draws its history.
import { ScanEngine } from '../../web/engine';
import { sized } from '../../web/kit';
import { drawChords } from '../web/CM-1';

const engine = new ScanEngine(); // it needs no page: it runs in a worker or a test too
for (let at = 0; at < 96000; at += 1024) {
  const block = Float32Array.from({ length: 1024 }, (_, i) => 0.2 * Math.sin((2 * Math.PI * 440 * (at + i)) / 48000));
  engine.push(block, block, 48000); // left, right, the sample rate
}
const g = sized(document.querySelector('canvas')!); // null while the canvas has no size
if (g) drawChords(g, [...engine.history].reverse()); // the newest window first
