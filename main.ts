// House of the Ninth Bell — 432 cards, the mark, nine house rules.
// Hand-in program.
//
// Copies the static game and its screenshots into the output directory and
// writes dossier.json with the kit's buildDossier, so the grader sees exactly
// the table the screenshots were taken from. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Dossier caps for this bounty: 160 KiB of source text, at most four
// screenshots of at most 256 KiB each.
const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
};

function stage(name: string): void {
  const target = join(outputDir, name);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(repoRoot, name), target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stage('game');
stage('screenshots');

const dossier = buildDossier(outputDir, CAPS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('House of the Ninth Bell handed in to ' + outputDir +
  ' (dossier.json ' + dossier.length + ' bytes)');
console.log('432 cards (48 bases x 9 forms), 6 schools, 12 relics, 9 house rules, 8 wardens — the house is open.');
