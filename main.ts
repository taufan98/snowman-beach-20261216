// snowman-beach-20261216 — "Snowman on His First Beach Job: The Melting
// Ice Cream Seller" ($2, make.fun).
//
// The entry is one original AI-generated picture: a round snowman on his
// first day as a beach ice-cream seller, in a white vendor apron, red bow
// tie and paper vendor hat, standing beside his striped ice-cream cart
// under a blazing sun. He gives a confident thumbs-up with a huge strained
// grin, bravely pretending he is not melting — while water drips all over
// him, his carrot nose drips, his other stick arm droops, his ice-cream
// scoops melt, and a puddle of meltwater spreads around his base. A
// seagull fans him with one wing in concern. The picture was generated
// with an image model, then converted to a 1024x1024 palette PNG
// (554,194 bytes, inside the gate's 1 MiB cap) and saved as entry.png.
//
// This program (Node 22, standard library only) copies entry.png to
// /output/entry.png and verifies the copy byte for byte, so the grader's
// two runs write identical bytes or fail loudly.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);
const TARGET = join(OUTPUT_DIR, "entry.png");

const expected = readFileSync(SOURCE);

// Gate self-check: a whole PNG, exactly 1024x1024, at most 1 MiB.
// PNG layout: 8-byte signature, then the IHDR chunk whose width and
// height are big-endian uint32s at offsets 16 and 20.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_SIGNATURE.every((byte, i) => expected[i] === byte)) {
  throw new Error("main.ts: entry.png is not a PNG");
}
const width = expected.readUInt32BE(16);
const height = expected.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`main.ts: entry.png is ${width}x${height}, not 1024x1024`);
}
if (expected.length > 1_048_576) {
  throw new Error(`main.ts: entry.png is ${expected.length} bytes, over 1 MiB`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

if (!existsSync(TARGET)) {
  throw new Error("main.ts: entry.png was not written to " + OUTPUT_DIR);
}
const written = readFileSync(TARGET);
if (!written.equals(expected)) {
  throw new Error("main.ts: /output/entry.png differs from entry.png");
}
console.log(`main.ts: wrote ${TARGET} (${written.length} bytes)`);
