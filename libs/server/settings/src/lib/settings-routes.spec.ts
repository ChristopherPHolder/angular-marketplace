// @vitest-environment node
import { createMarketServer } from '@marketplace/server/testing';
import { settingsRoutes } from './settings-routes';

const createTestServer = () =>
  createMarketServer((app) =>
    app.register(settingsRoutes, { prefix: '/settings' }),
  );

const PAGE = '/api/markets/sneakers/settings/selling/editor/drafts';

describe('settingsRoutes', () => {
  it('has nothing until somebody saves, and then the last of it', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    expect((await ben.get(PAGE)).json()).toEqual({});

    await ben.put(PAGE, { days: 30, remind: true });
    await ben.put(PAGE, { days: 7, labels: ['New'] });

    expect((await ben.get(PAGE)).json()).toEqual({ days: 7, labels: ['New'] });
  });

  it('starts a list with its first rows, until somebody changes it', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    const rules =
      '/api/markets/sneakers/settings/purchase/payments/payment-methods';
    const { rows } = (await ben.get(rules)).json();
    expect(rows.length).toBeGreaterThan(0);

    await ben.put(rules, { rows: [] });

    expect((await ben.get(rules)).json()).toEqual({ rows: [] });
  });

  it('keeps every page and every market apart', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    await ben.put(PAGE, { days: 30 });

    for (const other of [
      '/api/markets/homes/settings/selling/editor/drafts',
      '/api/markets/sneakers/settings/selling/editor/import-listings',
    ]) {
      expect((await ben.get(other)).json()).toEqual({});
    }
  });

  it('takes one permission to read and another to save', async () => {
    const server = await createTestServer();
    const sales = '/api/markets/sneakers/settings/selling/sales/sales';
    const [milo, ada] = [
      await server.signedIn('milo'),
      await server.signedIn('ada'),
    ];

    expect((await milo.get(sales)).statusCode).toBe(200);
    expect((await milo.put(sales, { days: 7 })).statusCode).toBe(403);
    expect((await ada.get(PAGE)).statusCode).toBe(403);
    expect((await server.visitor().get(PAGE)).statusCode).toBe(401);
  });

  it('gives everybody settings of their own on pages for everybody', async () => {
    const server = await createTestServer();
    const mine =
      '/api/markets/sneakers/settings/account/preferences/reading-and-display';
    const [ben, ada] = [
      await server.signedIn('ben'),
      await server.signedIn('ada'),
    ];

    await ada.put(mine, { units: 'miles' });

    expect((await ada.get(mine)).json()).toEqual({ units: 'miles' });
    expect((await ben.get(mine)).json()).toEqual({});
    expect((await server.visitor().get(mine)).statusCode).toBe(401);
    // They have no token yet, so this is refused even earlier.
    expect((await server.visitor().put(mine, {})).statusCode).not.toBe(200);
  });

  it('never shows a seller what another seller saved', async () => {
    const server = await createTestServer();
    const drafts = '/api/markets/sneakers/settings/selling/editor/drafts';
    const ben = await server.signedIn('ben');
    const cleo = await server.signedIn('cleo');

    await ben.put(drafts, { days: 30 });
    await cleo.put(drafts, { days: 7 });

    expect((await ben.get(drafts)).json()).toEqual({ days: 30 });
  });

  it('is shared by the people who run a market', async () => {
    const server = await createTestServer();
    const texts = '/api/markets/sneakers/settings/studio/texts/texts';
    const [elif, finn] = [
      await server.signedIn('elif'),
      await server.signedIn('finn'),
    ];

    await elif.put(texts, { sort: 'newest' });

    expect((await finn.get(texts)).json()).toEqual({ sort: 'newest' });
  });

  it.each(['selling/editor/nothing', 'selling/nothing/drafts', 'a/b/c'])(
    "doesn't know %s",
    async (path) => {
      const ben = await (await createTestServer()).signedIn('ben');
      const url = `/api/markets/sneakers/settings/${path}`;

      expect((await ben.get(url)).statusCode).toBe(404);
      expect((await ben.put(url, {})).statusCode).toBe(404);
    },
  );

  it('refuses a body that is too large, or no object', async () => {
    const ben = await (await createTestServer()).signedIn('ben');

    const long = await ben.put(PAGE, { text: 'a'.repeat(70_000) });
    const list = await ben.put(PAGE, [1, 2]);

    expect([long.statusCode, list.statusCode]).toEqual([413, 400]);
  });
});
