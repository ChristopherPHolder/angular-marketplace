import { existsSync, readFileSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const known = new Map();

/**
 * Reads the text files of a folder side by side. One after another, most of
 * the time goes into waiting for the disk.
 */
export async function readAhead(folder) {
  const entries = await readdir(folder, {
    recursive: true,
    withFileTypes: true,
  });
  const waiting = entries
    .filter((entry) => entry.isFile() && /\.(ts|json|mjs|md)$/.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
  const readNext = async () => {
    for (let file = waiting.pop(); file; file = waiting.pop())
      known.set(file, await readFile(file, 'utf8'));
  };
  await Promise.all(Array.from({ length: 32 }, readNext));
}

/** What is in a file, or nothing if there is no such file. */
export function textOf(file) {
  if (!known.has(file) && existsSync(file))
    known.set(file, readFileSync(file, 'utf8'));
  return known.get(file);
}

/** For whoever writes a file that others read later. */
export function remember(file, text) {
  known.set(file, text);
}
