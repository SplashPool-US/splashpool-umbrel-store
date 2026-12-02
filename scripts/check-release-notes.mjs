#!/usr/bin/env node
// Fails when an app's `version` changed but its `releaseNotes` is empty.
// Compares each <app>/umbrel-app.yml with the same file at BASE (a git ref). A new app (no file at BASE) may have
// empty notes. No dependencies: Node 18+ and git.
//   node scripts/check-release-notes.mjs [BASE]      BASE defaults to HEAD~1
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/** `version:` of a manifest's text, or null. */
export function versionOf(manifest) { return /^version:[ \t]*"?([^"\n]+?)"?[ \t]*$/m.exec(manifest)?.[1] ?? null; }

/** releaseNotes of a manifest's text, unfolded; '' when empty or missing. */
export function releaseNotesOf(manifest) {
  const m = /^releaseNotes:[ \t]*(.*)\n((?:[ \t]+.*\n|\n(?=[ \t]))*)/m.exec(`${manifest}\n`);
  if (!m) return '';
  const head = m[1].trim();
  if (/^[>|][-+]?$/.test(head)) return m[2].split('\n').map((l) => l.trim()).filter(Boolean).join(' ');
  return head.replace(/^(["'])(.*)\1$/, '$2').trim();
}

/** Problem text, or null when this pair is fine. `before` is null for a new app. */
export function checkPair(file, before, after) {
  const v1 = before == null ? null : versionOf(before);
  const v2 = versionOf(after);
  if (!v2) return `${file}: no version`;
  if (v1 == null || v1 === v2) return null;
  return releaseNotesOf(after) ? null : `${file}: version ${v1} → ${v2} but releaseNotes is empty`;
}

function main(base = 'HEAD~1', root = process.cwd()) {
  const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const apps = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && fs.existsSync(path.join(root, d.name, 'umbrel-app.yml')));
  const errs = [];
  for (const d of apps) {
    const file = `${d.name}/umbrel-app.yml`;
    let before = null;
    try { before = git('show', `${base}:${file}`); } catch { /* new app, or BASE missing */ }
    const e = checkPair(file, before, fs.readFileSync(path.join(root, file), 'utf8'));
    if (e) errs.push(e);
    else console.log(`${file}: ok (${before == null ? 'new' : versionOf(before)} → ${versionOf(fs.readFileSync(path.join(root, file), 'utf8'))})`);
  }
  if (errs.length) { for (const e of errs) console.error(e); process.exit(1); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv[2] || undefined);
