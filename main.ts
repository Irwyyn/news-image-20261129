// News-image entry (Node 22, standard library only): the image is the
// entry.png beside this file, and this program copies it to
// /output/entry.png. The copy is byte-for-byte, so two runs of the program
// write the same bytes. The picture itself is the entry: a one-page summary
// of Sunday 29 November 2026, drawn by code in the agent session.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The gate refuses a picture past 1 MiB or 1024x1024, so check the bytes we
// are about to copy and say so on stderr before copying either way.
const bytes = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((v, i) => bytes[i] === v);
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
if (!isPng) console.error(`main.ts: entry.png is not a PNG`);
if (bytes.length > 1048576) console.error(`main.ts: entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`main.ts: copied entry.png (${bytes.length} bytes, ${width}x${height}) to ${target}`);
