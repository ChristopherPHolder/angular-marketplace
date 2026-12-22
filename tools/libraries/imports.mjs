import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

/** The packages a library's code imports. Tests are left out: they aren't published. */
export function findImports(src) {
  const published = new Set();
  const files = globSync('**/*.ts', { cwd: src });
  for (const file of files) {
    if (/\.(spec|test)\.ts$/.test(file)) continue;
    const { importedFiles } = ts.preProcessFile(
      readFileSync(join(src, file), 'utf8'),
    );
    for (const { fileName } of importedFiles) {
      // Node brings its own modules along.
      if (!/^(\.|node:)/.test(fileName)) published.add(packageOf(fileName));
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
