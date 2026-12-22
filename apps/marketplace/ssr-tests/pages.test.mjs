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
const ORIGIN = `http://localhost:${PORT}`;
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
  const response = await fetch(`${ORIGIN}${path}`, {
    headers,
    redirect: 'manual',
  });
  return {
    status: response.status,
    headers: response.headers,
    html: await response.text(),
  };
};

// One of every kind that visitors may see. `{guides}` is the first guide there is.
for (const address of [
  '/',
  '/encore-row',
  '/lot-and-linden',
  '/stockroom',
  '/solestead/sign-in',
  '/solestead/search/results?q=runner&sort=-price',
  '/wohnhafen/search/map-search',
  '/tierra-y-motor/search/wanted',
  '/solestead/listing/details/demo:85',
  '/wohnhafen/listing/sellers/seller-directory',
  '/solestead/listing/sellers/demo:43',
  '/solestead/listing/reviews',
  '/tierra-y-motor/discovery/categories',
  '/tierra-y-motor/discovery/categories/category/demo:1',
  '/solestead/discovery/collections',
  '/learnwright/discovery/collections/collection/{collections}',
  '/learnwright/discovery/guides',
  '/learnwright/discovery/guides/guide/{guides}',
  '/solestead/discovery/deals',
  '/encore-row/discovery/events',
  '/solestead/discovery/compare',
  '/solestead/purchase/bag',
  '/solestead/purchase/checkout',
  '/solestead/search/query',
]) {
  test(`${address} is the same for every device, so one copy serves all`, async () => {
    const path = await withId(address);
    const onPhone = await get(path, { 'user-agent': PHONE });
    const onDesktop = await get(path, { 'user-agent': DESKTOP });

    assert.equal(onPhone.status, 200);
    assert.equal(inOneOrder(onPhone.html), inOneOrder(onDesktop.html));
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

const INSIGHTS = '/solestead/insights/summary';

test('a visitor signs in before a page for sellers, and comes back', async () => {
  const { status, headers } = await get(INSIGHTS);

  assert.equal(status, 302);
  assert.equal(
    headers.get('location'),
    `/solestead/sign-in?returnTo=${encodeURIComponent(INSIGHTS)}`,
  );
});

for (const [role, expected] of [
  ['buyer', 403],
  ['seller', 200],
]) {
  test(`a ${role} gets ${expected} for a page for sellers, kept by no cache`, async () => {
    const { status, headers } = await get(INSIGHTS, {
      cookie: await signInAs(role),
    });

    assert.equal(status, expected);
    assert.match(headers.get('cache-control'), /no-store/);
  });
}

/**
 * Components add their styles, and answers are kept for the browser, in the
 * order in which data came. That says nothing about who asked, and differs
 * between two requests of the same phone.
 */
function inOneOrder(html) {
  const styles = /<style[^>]*>.*?<\/style>/gs;
  const state = /(?<=<script id="ng-state"[^>]*>).*?(?=<\/script>)/s;
  const [answers] = html.match(state);
  return [
    html.replace(styles, '').replace(state, ''),
    ...html.match(styles).sort(),
    ...Object.entries(JSON.parse(answers))
      .map((answer) => JSON.stringify(answer))
      .sort(),
  ].join('\n');
}

async function withId(address) {
  const [, market] = address.split('/');
  const [placeholder, entities] = address.match(/{(.+)}/) ?? [];
  if (!placeholder) return address;
  const list = await get(`/api/markets/${market}/${entities}?pageSize=1`);
  return address.replace(placeholder, JSON.parse(list.html).items[0].id);
}

/** @returns the cookies a browser would have afterwards */
async function signInAs(role) {
  const people = await (await fetch(`${ORIGIN}/api/demo-people`)).json();
  const { email, password } = people.find((one) => one.role === role);
  const cookiesOf = (response) =>
    response.headers.getSetCookie().map((cookie) => cookie.split(';')[0]);

  const visit = cookiesOf(await fetch(`${ORIGIN}/api/session`));
  const [, token] = visit.join().match(/XSRF-TOKEN=([^,]+)/);
  const signedIn = await fetch(`${ORIGIN}/api/session`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-xsrf-token': token,
      cookie: visit.join('; '),
    },
    body: JSON.stringify({ email, password }),
  });
  return [...visit, ...cookiesOf(signedIn)].join('; ');
}
