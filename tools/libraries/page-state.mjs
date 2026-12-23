/** What a widget shares with others on its page, read from its code. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const CALLS = [
  ['needs', /\bneedFromPage\(\s*(\w+)/g],
  ['shares', /\b(?:shareWithPage|contributeToPage)\(\s*(\w+)/g],
  ['reads', /\breadFromPage\(\s*(\w+)/g],
];

/**
 * The calls are the only declaration there is, so it can't be out of date.
 *
 * @returns names of keys: `needs` is no use without, `shares` can set, `reads`
 * makes use of when it is there. Undefined for a widget that keeps to itself
 */
export function sharedBy(library) {
  const folder = join(library, 'src/lib');
  if (!existsSync(folder)) return undefined;
  const code = readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith('.ts') && !file.endsWith('.spec.ts'))
    .map((file) => readFileSync(join(folder, file), 'utf8'))
    .join('\n');
  const found = CALLS.map(([how, call]) => [
    how,
    [...new Set(Array.from(code.matchAll(call), ([, key]) => key))].sort(),
  ]).filter(([, keys]) => keys.length);
  return found.length ? Object.fromEntries(found) : undefined;
}
