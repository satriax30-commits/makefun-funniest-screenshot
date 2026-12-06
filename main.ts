// Funniest-screenshot entry: a 2:14 AM wrong-number iMessage.
// A delivery driver insists Kevin ordered 2 large pepperonis and 47 wings
// for $27.50; Kevin has never met him, but still wants the pizza left by
// the door. The screenshot lives in entry.png beside this file; the program
// copies it to the output directory so the grader sees exactly those bytes.
// Node 22, standard library only. Deterministic: no clock, no randomness,
// no network. The image is 576x1024 and well under the 1 MiB gate, so the
// copy below is byte-identical on every run. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
if (!existsSync(source)) {
  throw new Error('entry.png is missing beside main.ts');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));
