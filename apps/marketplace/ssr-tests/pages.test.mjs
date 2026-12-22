/**
 * The built server with the real app: what unit tests can't show, because
 * Angular draws pages only from a build. Run with `nx test-ssr marketplace`.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(
  new URL('../../../dist/apps/marketplace/server/server.mjs', import.meta.url),
);
const PORT = 4390;
const PHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) Mobile/15E148';
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/150.0.0.0';

const server = spawn(process.execPath, [SERVER], {
  env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
  stdio: ['ignore', 'pipe', 'inherit'],
});

before(() => once(server.stdout, 'data'));

after(async () => {
  server.kill('SIGTERM');
  await once(server, 'exit');
});

const get = async (path, headers = {}) => {
  const response = await fetch(`http://localhost:${PORT}${path}`, { headers });
  return {
    status: response.status,
    headers: response.headers,
    html: await response.text(),
  };
};

for (const path of [
  '/',
  '/solestead/sign-in',
  '/solestead/listing/details/demo:85',
  '/wohnhafen/sign-in',
  '/wohnhafen/listing/sellers/seller-directory',
]) {
  test(`${path} is the same for every device, so one copy serves all`, async () => {
    const onPhone = await get(path, { 'user-agent': PHONE });
    const onDesktop = await get(path, { 'user-agent': DESKTOP });

    assert.equal(onPhone.status, 200);
    assert.equal(onPhone.html, onDesktop.html);
    assert.match(onPhone.headers.get('cache-control'), /public.*s-maxage/);
    assert.equal(onPhone.headers.get('vary'), 'Cookie');
    assert.equal(onPhone.headers.get('set-cookie'), null);
  });
}

test('a page has its content, language and colors before any script runs', async () => {
  const { html } = await get('/wohnhafen/sign-in');

  assert.match(html, /<html[^>]* lang="de"/);
  assert.match(html, /Wohnhafen/);
  assert.match(html, /--color-primary:\s*#0c5a69/);
});

test('the title of a page is in the language of the market', async () => {
  const { html } = await get('/wohnhafen/listing/sellers/seller-directory');

  assert.match(html, /<title>Alle Anbieter · Wohnhafen<\/title>/);
});

for (const [what, path] of [
  ['a market that does not exist', '/nowhere'],
  ['a domain the market has switched off', '/solestead/listing/history'],
  ['a page its domain does not have', '/solestead/listing/details/a/b/c'],
  ['a listing that is gone', '/solestead/listing/details/demo:0'],
  ['an area that does not exist', '/solestead/nothing/here'],
]) {
  test(`${what} is not found`, async () => {
    const { status, html } = await get(path);

    assert.equal(status, 404);
    // Says so, instead of an empty page.
    assert.match(html, /doesn.t exist|isn.t here any more/);
  });
}
