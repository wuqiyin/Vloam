import fs from 'node:fs';
import path from 'node:path';
import type { ChangelogFile } from './types';

function changelogPaths(site?: string): string[] {
  if (site === 'vloamdb' || site === 'vloamclip') {
    return [
      path.resolve(`public/${site}/changelog.json`),
      path.resolve('public/changelog.json'),
    ];
  }
  return [path.resolve('public/changelog.json')];
}

/** @param site `vloamdb` | `vloamclip` reads namespaced public config first. */
export function readChangelog(site?: string): ChangelogFile {
  for (const filePath of changelogPaths(site)) {
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw) as ChangelogFile;
    } catch {
      // try next
    }
  }
  throw new Error(`changelog.json not found for site=${site ?? 'default'}`);
}
