// main.ts — Chainspell v4 hand-in: copies game/ and screenshots/ from
// this repository into the output directory and writes dossier.json
// with buildDossier from vendor/makefun-game.ts. Node 22, stdlib only.
// v4 fix: v3 called rmSync on the whole output directory, which throws
// EBUSY when the grader's /output is a mounted volume (run_completes
// failed, exit code 1). v4 clears the directory's contents instead and
// reports a dossier refusal instead of crashing.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(src: string, dest: string): void {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dest, entry);
    if (statSync(from).isDirectory()) {
      copyTree(from, to);
    } else {
      cpSync(from, to);
    }
  }
}

// Clear a directory's contents without removing the directory itself.
// The grader mounts /output as a writable volume: rmSync on the mount
// point throws EBUSY ("device or resource busy") and kills the run with
// exit code 1 — that is what rejected v3. Removing each child instead
// leaves the mount point alone.
function clearDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameDir) || !statSync(gameDir).isDirectory()) {
    throw new Error('main.ts: game/ directory is missing from the repository');
  }
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error('main.ts: game/index.html is missing');
  }
  if (!existsSync(shotsDir)) {
    throw new Error('main.ts: screenshots/ directory is missing');
  }

  clearDir(OUTPUT_DIR);
  copyTree(gameDir, join(OUTPUT_DIR, 'game'));
  copyTree(shotsDir, join(OUTPUT_DIR, 'screenshots'));

  let dossier: string;
  try {
    dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  } catch (err) {
    // A dossier refusal means the entry is invalid; report it and exit 1
    // the way the kit's starter does, instead of crashing with a stack.
    console.error(`main.ts: no dossier.json written: ${(err as Error).message}`);
    process.exitCode = 1;
    return;
  }
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);

  // A small sanity echo so a local run shows what was handed in.
  const shotCount = readdirSync(join(OUTPUT_DIR, 'screenshots')).filter((f) => !f.startsWith('.')).length;
  console.log(`chainspell v4: wrote ${OUTPUT_DIR} (game/ + ${shotCount} screenshots + dossier.json ${dossier.length} bytes)`);
}

main();
