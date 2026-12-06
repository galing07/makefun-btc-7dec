// One exact close, one reason.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'Bitcoin closes 7 December at $47,186: the capitulation low held as quantum-scare headlines faded, spot buyers reclaimed the prior close, and short covering into the intraday shelf should fade just shy of a breakout.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
