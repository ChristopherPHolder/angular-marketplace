/**
 * Rebuilds the libraries that changed, for the dev server next to it.
 *
 * Undo an edit and Nx takes the earlier output from its cache, with the time it
 * was first built. The dev server ignores a file that looks older than the one
 * it knows and keeps showing the edit, so restored files get the current time.
 */
import { spawnSync } from 'node:child_process';
import { lstatSync, readdirSync, utimesSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const output = join(root, 'dist/libs');

const startedAt = Date.now();
const { status } = spawnSync(
  'nx',
  [
    'run-many',
    '-t',
    'build',
    '--exclude=marketplace',
    '--outputStyle=static',
    ...process.argv.slice(2),
  ],
  { cwd: root, stdio: 'inherit' },
);

const now = new Date();
for (const entry of readdirSync(output, {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const { ctimeMs, mtimeMs } = lstatSync(file);
  // Put here just now, but written before that.
  if (ctimeMs >= startedAt && mtimeMs < startedAt) utimesSync(file, now, now);
}

process.exitCode = status ?? 1;
