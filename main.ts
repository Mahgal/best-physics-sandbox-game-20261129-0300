// Emberworks Sandbox — entry builder.
//
// Running `node main.ts` copies the playable game and its screenshots into the
// output folder the scorer expects, then writes dossier.json describing them.
// Everything here uses only the Node standard library plus the vendored
// dossier helper, so the same command works anywhere Node 22 runs.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// The folder this file lives in is the source of truth for game/ and
// screenshots/; resolving paths from here keeps the build correct no matter
// which directory the command is launched from.
const here = dirname(fileURLToPath(import.meta.url));

// The grader hands us MAKEFUN_OUTPUT_DIR; local runs fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure the destination exists, then mirror both asset trees into it.
// cpSync with recursive copies files and nested folders in one call.
mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

// Caps mirror the bounty's gate: a 160 KiB dossier text budget, at most four
// screenshots of 256 KiB each, and generous room for the game tree itself.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`Emberworks Sandbox: game + screenshots copied to ${outDir}, dossier.json written.`);
