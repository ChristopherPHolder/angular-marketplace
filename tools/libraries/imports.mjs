import { globSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { textOf } from './files.mjs';

/** The packages a library's code imports, and apart from them those of its tests: they aren't published. */
export function findImports(src) {
  const published = new Set();
  const inSpecs = new Set();
  let usesHttp = false;
  const files = globSync('**/*.ts', { cwd: src });
  for (const file of files) {
    const found = /\.(spec|test)\.ts$/.test(file) ? inSpecs : published;
    const { importedFiles } = ts.preProcessFile(textOf(join(src, file)));
    for (const { fileName } of importedFiles) {
      if (found === published && fileName === '@angular/common/http')
        usesHttp = true;
      // Node brings its own modules along.
      if (!/^(\.|node:)/.test(fileName)) found.add(packageOf(fileName));
    }
  }
  return {
    published,
    inSpecs,
    usesHttp,
    tested: files.some((file) => file.endsWith('.spec.ts')),
    hasCode: files.length > 1,
  };
}

function packageOf(specifier) {
  if (specifier.startsWith('@marketplace/')) return specifier;
  const parts = specifier.split('/');
  return parts.slice(0, specifier.startsWith('@') ? 2 : 1).join('/');
}
