// DealCheck — Black Friday 2026 entry (Node 22, standard library only).
//
// The site itself is app/: plain static files — index.html, a stylesheet, and
// ES modules holding the deal data and the search/filter/sort logic. Nothing
// it runs, styles, or shows loads over the network; each deal links out to
// its store. This program hands the entry in: it copies app/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json — the summary the judge reads (the screenshots, the
// first load's files and bytes, and the source) — using the vendored make.fun
// library. vendor/makefun-frontend.ts is the kit's copy, left as it is: the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyDir(name) {
  const src = join(here, name);
  const dst = join(out, name);
  mkdirSync(dst, { recursive: true });
  if (existsSync(src)) cpSync(src, dst, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyDir('app');
copyDir('screenshots');

// The scorer's own caps: only text_max_bytes shapes the bytes; the rest
// refuse an entry the scorer would refuse — more than 4 screenshots or one
// over 256 KiB; more than 993 files and directories in app/ or 16 MiB of
// app files.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
