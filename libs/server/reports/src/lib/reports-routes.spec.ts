// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  MarketServerOptions,
  createMarketServer,
} from '@marketplace/server/testing';
import { reportRoutes } from './reports-routes';

const createTestServer = (options: MarketServerOptions = {}) =>
  createMarketServer((app) => app.register(reportRoutes), {
    prefix: '/reports',
    ...options,
  });

const WEEK = 'from=2026-03-02&to=2026-03-08';

describe('reportRoutes', () => {
  it('says the same every time, a number for each day', async () => {
    const ben = await (await createTestServer()).signedIn('ben');

    const report = (await ben.get(`/api/reports/views?${WEEK}`)).json();
    const again = (await ben.get(`/api/reports/views?${WEEK}`)).json();

    expect(report.days).toHaveLength(7);
    expect(report.value).toBe(
      report.days.reduce((sum: number, day: number) => sum + day, 0),
    );
    expect(again).toEqual(report);
  });

  it('compares with the days before, or with the same days last year', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    const get = async (query: string) =>
      (await ben.get(`/api/reports/views?${query}`)).json();

    const before = await get(`${WEEK}&against=before`);
    const lastYear = await get(`${WEEK}&against=last-year`);

    const weekBefore = await get('from=2026-02-23&to=2026-03-01');
    const weekLastYear = await get('from=2025-03-03&to=2025-03-09');
    expect(before.daysBefore).toEqual(weekBefore.days);
    expect(lastYear.daysBefore).toEqual(weekLastYear.days);
    expect(lastYear.before).toBe(weekLastYear.value);
  });

  it('compares a shop with others like it, on the same days', async () => {
    const server = await createTestServer();
    const ben = await server.signedIn('ben');
    const gita = await server.signedIn('gita');
    const url = `/api/reports/orders?${WEEK}&against=similar`;

    const { days, daysBefore } = (await ben.get(url)).json();
    const market = await gita.get(`${url}&module=analytics/sales`);

    expect(daysBefore).toHaveLength(7);
    expect(daysBefore).not.toEqual(days);
    expect(market.statusCode).toBe(400);
  });

  it('knows nothing about days to come, except in a forecast', async () => {
    const ben = await (await createTestServer()).signedIn('ben');
    const days = async (metric: string) =>
      (
        await ben.get(`/api/reports/${metric}?from=2150-01-01&to=2150-01-02`)
      ).json().days;

    expect(await days('views')).toEqual([null, null]);
    expect(await days('demand')).toEqual([
      expect.any(Number),
      expect.any(Number),
    ]);
  });

  it('splits a number into parts, the largest first', async () => {
    const ben = await (await createTestServer()).signedIn('ben');

    const parts = (
      await ben.get(`/api/reports/views/by/device?${WEEK}`)
    ).json();

    expect(parts.map(({ label }: { label: string }) => label)).toEqual([
      'Phone',
      'Desktop',
      'Tablet',
    ]);
    expect(parts[0].value).toBeGreaterThan(parts[2].value);
    const { before } = (await ben.get(`/api/reports/views?${WEEK}`)).json();
    const sum = parts.reduce(
      (total: number, part: { before: number }) => total + part.before,
      0,
    );
    expect(Math.abs(sum - before)).toBeLessThan(3);
  });

  it('names what this market sells, and what people type to find it', async () => {
    const server = await createTestServer({
      items: {
        listing: [
          listingMother.build({
            id: 'demo:1',
            title: 'Runner One, blue',
            sellerId: 'demo:kicks',
            status: 'live',
            views: 90,
          }),
          listingMother.build({
            id: 'demo:2',
            title: 'Court Classic low',
            sellerId: 'demo:kicks',
            status: 'live',
            views: 40,
          }),
          listingMother.build({
            id: 'demo:3',
            title: 'Trail Pro',
            sellerId: 'demo:kicks',
            status: 'sold',
            views: 70,
          }),
        ],
      },
    });
    const ben = await server.signedIn('ben');
    const labels = async (path: string) => {
      const parts = await ben.get(`/api/reports/${path}?${WEEK}`);
      return parts.json().map(({ label }: { label: string }) => label);
    };

    expect(await labels('revenue/by/listing')).toEqual([
      'Runner One, blue',
      'Court Classic low',
    ]);
    expect(await labels('searches/by/term')).toEqual([
      'runner one',
      'court classic',
    ]);
    expect(await labels('missed-searches/by/term')).toEqual(['trail pro']);
  });

  it.each([
    'from=2026-03-08&to=2026-03-02',
    'from=2020-01-01&to=2026-01-01',
    'from=yesterday&to=today',
    '',
  ])('refuses the period "%s"', async (period) => {
    const ben = await (await createTestServer()).signedIn('ben');

    expect((await ben.get(`/api/reports/views?${period}`)).statusCode).toBe(
      400,
    );
  });

  it('is for people who sell here or run the market', async () => {
    const server = await createTestServer();
    const url = `/api/reports/views?${WEEK}`;

    const ada = await (await server.signedIn('ada')).get(url);
    const visitor = await server.visitor().get(url);

    expect([ada.statusCode, visitor.statusCode]).toEqual([403, 401]);
  });

  describe('of a seller', () => {
    const open = () =>
      createTestServer({
        items: {
          listing: [
            listingMother.build({
              id: 'demo:1',
              title: 'Runner One',
              sellerId: 'demo:kicks',
              status: 'live',
              views: 90,
            }),
            listingMother.build({
              id: 'demo:2',
              title: 'Trail Pro',
              sellerId: 'demo:kicks',
              status: 'sold',
            }),
            listingMother.build({
              id: 'demo:3',
              title: 'Desk lamp',
              sellerId: 'demo:other',
              status: 'live',
              views: 400,
            }),
          ],
        },
      });

    it('has nothing of what others sell', async () => {
      const ben = await (await open()).signedIn('ben');

      const parts = await ben.get(`/api/reports/views/by/listing?${WEEK}`);
      const sellers = await ben.get(`/api/reports/views/by/seller?${WEEK}`);
      const other = await ben.get(`/api/reports/views?${WEEK}&listing=demo:3`);

      expect(parts.json()).toEqual([
        expect.objectContaining({ id: 'demo:1', label: 'Runner One' }),
      ]);
      expect(sellers.json()).toEqual([]);
      expect(other.statusCode).toBe(404);
    });

    it.each([
      ['demo:1', 'Runner One'],
      ['demo:2', 'Trail Pro'],
    ])('says what a number about %s is about', async (listing, about) => {
      const ben = await (await open()).signedIn('ben');

      const one = await ben.get(
        `/api/reports/views?${WEEK}&listing=${listing}`,
      );

      expect(one.json()).toMatchObject({ about });
    });

    it('is not the same as what another seller gets', async () => {
      const server = await open();
      const url = `/api/reports/views?${WEEK}`;

      const ben = await (await server.signedIn('ben')).get(url);
      const cleo = await (await server.signedIn('cleo')).get(url);

      expect(ben.json().value).not.toBe(cleo.json().value);
    });

    it('needs the permission of the page that asks', async () => {
      const ben = await (await open()).signedIn('ben');
      const ask = async (module: string) =>
        (await ben.get(`/api/reports/revenue?${WEEK}&module=${module}`))
          .statusCode;

      expect(await ask('insights/revenue')).toBe(200);
      expect(await ask('insights/traffic')).toBe(403);
      expect(await ask('analytics/sales')).toBe(403);
      expect(await ask('made/up')).toBe(403);
    });

    it('needs a shop', async () => {
      const hana = await (await open()).signedIn('hana');

      expect((await hana.get(`/api/reports/views?${WEEK}`)).statusCode).toBe(
        403,
      );
    });
  });

  describe('of the whole market', () => {
    it('is more than one seller has', async () => {
      const server = await createTestServer();
      const ben = await server.signedIn('ben');
      const gita = await server.signedIn('gita');

      const theirs = await ben.get(`/api/reports/revenue?${WEEK}`);
      const all = await gita.get(
        `/api/reports/revenue?${WEEK}&module=analytics/sales`,
      );

      expect(all.json().value).toBeGreaterThan(10 * theirs.json().value);
    });

    it('is only for the part of the business somebody works with', async () => {
      const gita = await (await createTestServer()).signedIn('gita');
      const ask = async (path: string) =>
        (await gita.get(`/api/reports/${path}`)).statusCode;

      expect(await ask(`orders?${WEEK}&module=analytics/sales`)).toBe(200);
      // Nothing says for whom, so it would be their own shop. They have none.
      expect(await ask(`orders?${WEEK}`)).toBe(403);
      expect(await ask(`orders?${WEEK}&module=analytics/health`)).toBe(403);
      expect(await ask(`sign-ups?${WEEK}&module=analytics/sales`)).toBe(403);
      expect(await ask(`orders/by/step?${WEEK}&module=analytics/sales`)).toBe(
        403,
      );
    });

    it('has parts which are as large as they are on their own', async () => {
      const gita = await (await createTestServer()).signedIn('gita');
      const sales = `${WEEK}&module=analytics/sales`;

      const [first] = (
        await gita.get(`/api/reports/revenue/by/channel?${sales}`)
      ).json();
      const own = await gita.get(
        `/api/reports/revenue?${sales}&channel=${first.id}`,
      );

      const { value, about } = own.json();
      expect(about).toBe(first.label);
      // Each day is rounded.
      expect(Math.abs(value - first.value)).toBeLessThan(8);
    });
  });
});
