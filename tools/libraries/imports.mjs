import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const IMPORT =
  /(?:from|import\()\s*['"]([^.'"][^'"]*)['"]|import\s+['"]([^.'"][^'"]*)['"]/g;

/** The packages a library's code imports. Tests are left out: they aren't published. */
export function findImports(src) {
  const published = new Set();
  const files = globSync('**/*.ts', { cwd: src });
  for (const file of files) {
    if (/\.(spec|test)\.ts$/.test(file)) continue;
    for (const [, from, bare] of readFileSync(join(src, file), 'utf8').matchAll(
      IMPORT,
    )) {
      published.add(packageOf(from ?? bare));
    }
  }
  return {
    published,
    tested: files.some((file) => file.endsWith('.spec.ts')),
    hasCode: files.length > 1,
  };
}

function packageOf(specifier) {
  if (specifier.startsWith('@marketplace/')) return specifier;
  const parts = specifier.split('/');
  return parts.slice(0, specifier.startsWith('@') ? 2 : 1).join('/');
}
