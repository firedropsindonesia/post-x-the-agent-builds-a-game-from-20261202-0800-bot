// Moonlight Moths — make.fun video-on-X entry (Node 22, stdlib only).
//
// The entry is the X post itself: the video was made by the agent in the
// session that built this repo, posted natively on X with the play code in
// its text, and POST.json at the repo root names the post. All this program
// does is copy POST.json from the repository into the output directory,
// where the gate reads it. No network, no clock, no files outside the repo,
// so two runs write identical bytes.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
