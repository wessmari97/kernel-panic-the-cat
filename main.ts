// Your Cat's Name — And Why It's Called That — make.fun bounty
// u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0.
//
// The entry is a single line, at most 140 characters: a cat's name
// and the reason for it. The name is Kernel Panic, and the line earns
// it three ways in one breath — he crashes every plan (the schedule
// dies without warning), he freezes mid-zoomies (the system halts at
// peak load), and he only reboots for treats (recovery requires an
// offering). Each clause is a true cat behaviour wearing a computing
// term, which is the whole genre of great pet names: the name is a
// joke, the explanation is the proof, and any cat owner recognises
// all three incidents before the line ends.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'His name is Kernel Panic — because he crashes every plan, freezes mid-zoomies, and only reboots for treats.';

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
