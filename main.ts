// Deal Verdict — the entrypoint (Node 22, standard library only).
//
// It hands the site in: copies this repository's app/ and screenshots/
// beside this file into /output (or MAKEFUN_OUTPUT_DIR outside the
// grader) and writes /output/dossier.json with buildDossier from the
// vendored make.fun library. The library refuses anything past its caps
// (too many files, an index.html over 1 MiB, a screenshot over 256 KiB),
// so a bad entry fails here, before it is submitted, with the library's
// own words on stderr.
//
// Run it twice and the two outputs are byte-identical: it copies files
// and writes a deterministic dossier, stamping nothing with the time.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces: the dossier text cap, at most 4
// screenshots of at most 256 KiB, app/ at most 993 entries and 16 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn(): void {
  // Fail fast with a plain message when the site is not where it should
  // be, instead of copying half an entry and letting buildDossier guess.
  const appDir = join(repoRoot, 'app');
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new Error('main.ts: app/index.html is missing — nothing to hand in');
  }
  mkdirSync(outDir, { recursive: true });
  cpSync(appDir, join(outDir, 'app'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), {
      recursive: true,
    });
  }
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  const dossierBytes = statSync(join(outDir, 'dossier.json')).size;
  console.log(
    `Deal Verdict handed in to ${outDir} (dossier.json ${dossierBytes.toLocaleString('en-US')} bytes)`,
  );
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
