/**
 * What only the server may know must not be in what visitors download. Lint
 * checks the imports. This checks the result: sentences of the server's code
 * survive the build, so they would show.
 */
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const SERVER_CODE = [
  'libs/server/**/*.ts',
  'libs/*/server/**/*.ts',
  'libs/sources/**/*.ts',
  'apps/marketplace/src/server/**/*.ts',
];
const filesIn = (patterns) =>
  globSync(patterns, {
    cwd: root,
    exclude: (path) => /node_modules|\/testing(\/|$)|\.spec\.ts$/.test(path),
  });
const read = (files) =>
  files.map((file) => readFileSync(`${root}/${file}`, 'utf8')).join('\n');

/**
 * Words in quotes that no build changes: without escapes, on one line. Not the
 * English that a translation belongs to, which is what the browser asks for.
 */
const sentencesOf = (code) =>
  [...code.matchAll(/'([A-Z][\w ,.:-]{24,})'(?!:)/g)].map(([, text]) => text);

test('nothing of the server is in what visitors download', () => {
  const server = filesIn(SERVER_CODE);
  const isServer = new Set(server);
  const browser = filesIn([
    'libs/**/*.ts',
    'libs/**/*.html',
    'apps/**/*.ts',
  ]).filter((file) => !isServer.has(file));
  const known = read(browser);
  const secrets = [...new Set(sentencesOf(read(server)))].filter(
    (sentence) => !known.includes(sentence),
  );
  const built = (side) =>
    read(filesIn([`dist/apps/marketplace/${side}/**/*.{js,mjs}`]));

  // Without this, a build that writes sentences differently would always pass.
  const onServer = built('server');
  const found = secrets.filter((secret) => onServer.includes(secret));
  assert.ok(found.length > 100, `only ${found.length} sentences are left`);

  const downloaded = built('browser');
  assert.deepEqual(
    secrets.filter((secret) => downloaded.includes(secret)),
    [],
  );
});
