#!/usr/bin/env node
/**
 * Module 03/04 regression check: confirms the dev-only previews
 * (/_dev/tokens, /_dev/components) never ship in a production build.
 *
 * Requires a fresh `dist/` — run `npm run build` first:
 *   npm run build && node scripts/verify-prod-exclusion.mjs
 *
 * Exits non-zero (and fails CI) if any marker below is found in the
 * built JS/CSS, or if dist/ has more than one JS/CSS asset (a sign a
 * dev-only route got its own chunk instead of being tree-shaken).
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(import.meta.dirname, '..', 'dist');
const MARKERS = [
  'TokensPreview',
  'ComponentsPreview',
  '_dev/tokens',
  '_dev/components',
  'tp-banner',
  'cp-banner',
  'Development preview',
];

if (!existsSync(DIST)) {
  console.error('✗ dist/ not found — run `npm run build` first.');
  process.exit(1);
}

const assetsDir = join(DIST, 'assets');
const files = existsSync(assetsDir) ? readdirSync(assetsDir) : [];
const jsFiles = files.filter((f) => f.endsWith('.js'));
const cssFiles = files.filter((f) => f.endsWith('.css'));

let failed = false;

if (jsFiles.length !== 1) {
  console.error(`✗ Expected exactly 1 production JS bundle, found ${jsFiles.length}: ${jsFiles.join(', ')}`);
  failed = true;
}
if (cssFiles.length !== 1) {
  console.error(`✗ Expected exactly 1 production CSS bundle, found ${cssFiles.length}: ${cssFiles.join(', ')}`);
  failed = true;
}

for (const file of [...jsFiles, ...cssFiles]) {
  const content = readFileSync(join(assetsDir, file), 'utf-8');
  for (const marker of MARKERS) {
    if (content.includes(marker)) {
      console.error(`✗ Found dev-only marker "${marker}" in production asset ${file}`);
      failed = true;
    }
  }
}

if (failed) {
  console.error('\nProduction exclusion check FAILED.');
  process.exit(1);
}

console.log(`✓ Production exclusion verified — ${jsFiles[0]}, ${cssFiles[0]}, no dev-only markers present.`);
