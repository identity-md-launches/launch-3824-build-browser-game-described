#!/usr/bin/env node
// PROTECTED FILE. The first step of `npm run build`.
//
// Reads src/game the way the publisher does before it shows a game, and stops the build when the
// publisher would refuse the source. Each finding is printed with its file, its line and the reason.
// It reads files and runs the compiler and the bundler's parser on them. It runs none of the game's
// code and makes no network request.
//
//   node scan/check.mjs            the game in this repository
//   node scan/check.mjs <folder>   another checkout (a folder that holds src/game)
//
// The rules are in rules.mjs, which is the publisher's own scan, copied here. The publisher runs its
// own copy and uses nothing of a delivery but src/game, so a change to this folder changes nothing
// about what is published.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSource } from './rules.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2] ? path.resolve(process.argv[2]) : root;
const started = Date.now();
const scan = scanSource(target, { templateDir: root });
const seconds = ((Date.now() - started) / 1000).toFixed(1);

if (scan.ok) {
  console.log(`source check: src/game is clean (${scan.files.sources} files, ${seconds} s).`);
} else {
  const lines = new Map();
  const lineOf = (file, line) => {
    if (!line) return '';
    if (!lines.has(file)) { try { lines.set(file, fs.readFileSync(path.join(target, file), 'utf8').split('\n')); } catch { lines.set(file, []); } }
    return (lines.get(file)[line - 1] || '').trim().slice(0, 140);
  };
  const count = scan.findings.length;
  console.error(`source check: the publisher would refuse this source. ${count} finding${count === 1 ? '' : 's'}:\n`);
  for (const f of scan.findings) {
    console.error(`  ${f.file}${f.line ? `:${f.line}` : ''}  [${f.id}]`);
    console.error(`      ${f.why}`);
    const shown = f.excerpt || lineOf(f.file, f.line);
    if (shown) console.error(`      > ${shown.replace(/[^\x20-\x7E]/g, '?')}`);
  }
  console.error(`\nFix each one in src/game and build again. Nothing was built (${seconds} s).`);
  process.exit(1);
}
