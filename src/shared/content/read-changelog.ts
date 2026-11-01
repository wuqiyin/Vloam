import fs from 'node:fs';
import path from 'node:path';
import type { ChangelogFile } from './types';

/** @param _site kept for call-site compatibility after monorepo split */
export function readChangelog(_site?: string): ChangelogFile {
  const filePath = path.resolve('public/changelog.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as ChangelogFile;
}
