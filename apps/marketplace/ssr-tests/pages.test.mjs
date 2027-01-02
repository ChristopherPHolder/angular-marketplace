/**
 * The built server with the real app: what unit tests can't show, because
 * Angular draws pages only from a build. Run with `nx test-ssr marketplace`.
 */
import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { startServer } from '../built-server.mjs';

const { origin: ORIGIN, stop } = await startServer();
const ROOT = fileURLToPath(new URL('../../..', import.meta.url));
const PHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) Mobile/15E148';
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/150.0.0.0';

after(stop);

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

const titlesIn = (html) => (html.match(/<h1\b/g) ?? []).length;

// One of every kind that visitors may see. `{guides}` is the first guide there is.
for (const address of [
  '/',
  '/encore-row',
  '/lot-and-linden',
  '/stockroom',
  '/solestead/account/access',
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
  '/solestead/search/query',
]) {
  test(`${address} is the same for every device, so one copy serves all`, async () => {
    const path = await withId(address);
    const onPhone = await get(path, { 'user-agent': PHONE });
    const onDesktop = await get(path, { 'user-agent': DESKTOP });

    assert.equal(onPhone.status, 200);
    assert.equal(inOneOrder(onPhone.html), inOneOrder(onDesktop.html));
    assert.match(onPhone.headers.get('cache-control'), /public.*s-maxage/);
    // Who is asking, the market of the site, and how they want it packed.
    // Never which browser.
    assert.equal(
      onPhone.headers.get('vary'),
      'Cookie, X-Market, Accept-Encoding',
    );
    assert.equal(onPhone.headers.get('set-cookie'), null);
    assert.equal(titlesIn(onPhone.html), 1, 'titles of the first level');
  });
}

for (const [how, headers] of [
  ['a header', { 'x-market': 'solestead' }],
  ['a cookie', { cookie: 'market=solestead' }],
]) {
  test(`${how} makes the site one market, and no link says which`, async () => {
    const { status, html } = await get('/', headers);
    const results = await get('/search/results', headers);

    assert.equal(status, 200);
    assert.match(html, /<html[^>]* data-market="solestead"/);
    assert.match(html, /href="\/search\/results/);
    assert.doesNotMatch(html, /href="\/solestead/);
    assert.doesNotMatch(html, /All demo markets/);
    assert.equal(results.status, 200);
  });
}

test('every market opens with one title, whatever stands at its top', async () => {
  const markets = await (await fetch(`${ORIGIN}/api/markets`)).json();

  const titles = await Promise.all(
    markets.map(async ({ market }) => [
      market,
      titlesIn((await get(`/${market}`)).html),
    ]),
  );

  assert.deepEqual(
    titles.filter(([, count]) => count !== 1),
    [],
  );
});

test('a page has its content, language and colors before any script runs', async () => {
  const { html } = await get('/wohnhafen/account/access');

  assert.match(html, /<html[^>]* lang="de"/);
  assert.match(html, /Wohnhafen/);
  assert.match(html, /--color-primary:\s*#0c5a69/);
});

test('a page brings the words it shows, not the whole language', async () => {
  const { html } = await get('/wohnhafen');
  const [, state] = html.match(/<script id="ng-state"[^>]*>(.*?)<\/script>/s);
  const { texts } = JSON.parse(state)['market:wohnhafen'];

  assert.equal(texts['Sign in'], 'Anmelden');
  assert.ok(Object.keys(texts).length < 1000, 'texts sent along');
});

test('a page names the code it was drawn with, so the browser loads that at once', async () => {
  const { html } = await get('/solestead');
  const [, state] = html.match(/<script id="ng-state"[^>]*>(.*?)<\/script>/s);
  const sent = JSON.parse(state);

  const widgets = sent['core-widgets'];
  assert.ok(widgets.includes('purchase/bag/bag-button'), 'of the frame');
  assert.ok(widgets.includes('discovery/categories/category-grid'), 'of it');
  assert.match(String(sent['core-layouts']), /\bframe\/.*\blanding\//);
});

test('the first pictures of a page do not wait for its scripts', async () => {
  const picturesOf = async (path) => {
    const { html } = await get(path);
    const page = html.slice(html.indexOf('<main'));
    return (page.match(/<img\b[^>]*>/g) ?? []).map((one) => ({
      isEager: one.includes('loading="eager"'),
      isUrgent: one.includes('fetchpriority="high"'),
    }));
  };
  const results = await picturesOf('/wohnhafen/search/results');
  const start = await picturesOf('/solestead');

  assert.ok(results.slice(0, 4).every((one) => one.isEager && one.isUrgent));
  assert.ok(results.slice(4).every((one) => !one.isEager));
  // The picture at the top of a start page comes before all others.
  assert.deepEqual(start.map(({ isUrgent }) => isUrgent).lastIndexOf(true), 0);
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

// What `when` hides isn't drawn and then covered: it never leaves the server.
for (const [path, forBuyers, forVisitors] of [
  [
    '/solestead',
    'orders-latest-order-widget',
    'discovery-newsletter-signup-widget',
  ],
  ['/wohnhafen', 'discovery-favourites-strip-widget'],
]) {
  test(`${path} is drawn for who looks at it`, async () => {
    const visitor = await get(path);
    const buyer = await get(path, { cookie: await signInAs('buyer') });
    const has = ({ html }, element) => html.includes(`<${element}`);

    assert.ok(!has(visitor, forBuyers), 'a visitor gets what is for buyers');
    assert.ok(has(buyer, forBuyers), 'a buyer misses what is for buyers');
    assert.match(buyer.headers.get('cache-control'), /private|no-store/);
    if (!forVisitors) return;
    assert.ok(has(visitor, forVisitors));
    assert.ok(!has(buyer, forVisitors));
  });
}

test('the address of an area leads to its first page', async () => {
  const { status, headers } = await get('/encore-row/discovery?from=mail');

  assert.equal(status, 302);
  assert.match(
    headers.get('location'),
    /^\/encore-row\/discovery\/[a-z-]+\?from=mail$/,
  );
});

const INSIGHTS = '/solestead/insights/summary';

test('a visitor signs in before a page for sellers, and comes back', async () => {
  const { status, headers } = await get(INSIGHTS);

  assert.equal(status, 302);
  assert.equal(
    headers.get('location'),
    `/solestead/account/access?returnTo=${encodeURIComponent(INSIGHTS)}`,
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

// One page of every area for staff that has something, and who may open it.
for (const address of [
  '/solestead/studio/themes',
  '/solestead/studio/layouts',
  '/solestead/studio/widget-library',
]) {
  test(`${address} is only for staff`, async () => {
    const visitor = await get(address);
    assert.equal(visitor.status, 302);
    assert.match(
      visitor.headers.get('location'),
      /\/account\/access\?returnTo=/,
    );

    const buyer = await get(address, { cookie: await signInAs('buyer') });
    assert.equal(buyer.status, 403);
    assert.match(buyer.html, /<h1/);

    const staff = await get(address, { cookie: await signInAs('staff') });
    assert.equal(staff.status, 200);
    assert.match(staff.html, /<h1/);
    assert.match(staff.headers.get('cache-control'), /no-store/);
  });
}

test('the address of every domain shows something, or says that nothing is there', async () => {
  const cookie = await signInAs('staff');
  const market = await marketWithMost();
  const waiting = globSync('libs/*/*/feature-shell/src/lib/routes.ts', {
    cwd: ROOT,
  }).map((file) => `/${market}/${file.split('/').slice(1, 3).join('/')}`);
  assert.ok(waiting.length > 50, `only ${waiting.length} domains`);

  const wrong = [];
  const work = async () => {
    for (let at = waiting.pop(); at; at = waiting.pop()) {
      const { status, html } = await get(at, { cookie });
      if (status >= 500 || (status === 200 && !wordsOf(html)))
        wrong.push(`${at}: ${status}`);
    }
  };
  await Promise.all(Array.from({ length: 8 }, work));

  assert.deepEqual(wrong.sort(), []);
});

/** What somebody can read of the page itself. */
const wordsOf = (html) =>
  (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]*>/g, '')
    .trim();

/** The market that has the most domains switched on. */
async function marketWithMost() {
  const markets = await (await fetch(`${ORIGIN}/api/markets`)).json();
  const sizes = await Promise.all(
    markets.map(async ({ market }) => {
      const at = `${ORIGIN}/api/markets/${market}/configuration`;
      return [market, (await (await fetch(at)).json()).modules.length];
    }),
  );
  return sizes.sort(([, a], [, b]) => b - a)[0][0];
}

test('a page skips what its configuration names and the app no longer has', async () => {
  const cookie = await signInAs('staff');
  const at = '/api/markets/second-sitting';
  const draft = JSON.parse((await get(`${at}/draft`, { cookie })).html);
  const GONE = 'gone/for-good';
  const pages = Object.fromEntries(
    Object.entries(draft.published.pages).map(([name, page]) => [
      name,
      {
        ...page,
        template: 'spiral',
        slots: Object.fromEntries(
          Object.entries(page.slots).map(([slot, sections]) => [
            slot,
            [
              { arrange: 'whirl', widgets: [{ widget: `${GONE}/widget` }] },
              ...sections.map((section) => ({
                ...section,
                widgets: section.widgets.map((one) => ({
                  ...one,
                  design: 'forgotten',
                })),
              })),
            ],
          ]),
        ),
      },
    ]),
  );
  const catalog = Object.fromEntries(
    Object.entries(draft.published.catalog).map(([name, type]) => [
      name,
      {
        ...type,
        attributes: type.attributes.map((one) => ({ ...one, type: 'riddle' })),
      },
    ]),
  );
  const interactions = { 'opening-a-listing': 'teleport' };
  const { revision } = await post(`${at}/draft`, cookie, {
    revision: draft.revision,
    changes: { pages, catalog, interactions, frame: 'orbit' },
  });
  await post(`${at}/versions`, cookie, { revision });

  for (const address of [
    '/second-sitting',
    '/second-sitting/search/results',
    '/second-sitting/listing/details/demo:1',
  ]) {
    const { status, html } = await get(address);
    assert.equal(status, 200, address);
    assert.match(html, /<h1/, address);
  }
});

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

async function post(path, cookie, body) {
  const [, token] = cookie.match(/XSRF-TOKEN=([^;]+)/);
  const response = await fetch(`${ORIGIN}${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-xsrf-token': token,
      cookie,
    },
    body: JSON.stringify(body),
  });
  assert.ok(response.ok, `${path} answered ${response.status}`);
  return response.json();
}
