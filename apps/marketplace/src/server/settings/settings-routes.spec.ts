// @vitest-environment node
import { createTestServer } from '../testing/create-test-server';

const PAGE = '/api/markets/sneakers/settings/selling/editor/drafts';

describe('settingsRoutes', () => {
  it('has nothing until somebody saves, and then the last of it', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    expect((await ben.get(PAGE)).json()).toEqual({});

    await ben.put(PAGE, { days: 30, remind: true });
    await ben.put(PAGE, { days: 7, labels: ['New'] });

    expect((await ben.get(PAGE)).json()).toEqual({ days: 7, labels: ['New'] });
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
    const [ben, ada] = [
      await server.signedIn('ben'),
      await server.signedIn('ada'),
    ];

    expect((await ben.get(sales)).statusCode).toBe(200);
    expect((await ben.put(sales, { days: 7 })).statusCode).toBe(403);
    expect((await ada.get(PAGE)).statusCode).toBe(403);
    expect((await server.visitor().get(PAGE)).statusCode).toBe(401);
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
