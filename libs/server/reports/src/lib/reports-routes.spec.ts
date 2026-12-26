// @vitest-environment node
import { Layer } from 'effect';
import { addressMother } from '@marketplace/entities/address/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { reviewMother } from '@marketplace/entities/review/testing';
import { addDays, toDay } from '@marketplace/core/reporting/util';
import { euros } from '@marketplace/core/kinds/testing';
import {
  MarketServerOptions,
  createMarketServer,
} from '@marketplace/server/testing';
import { Traffic, trackingRoutes } from '@marketplace/server/tracking';
import { reportRoutes } from './reports-routes';

/** Together with what they count. */
const routesWith = (options?: Parameters<typeof reportRoutes>[0]) =>
  Layer.mergeAll(trackingRoutes, reportRoutes(options)).pipe(
    Layer.provide(Traffic.layer),
  );

/** Two shops with as much for sale, or whatever a test is about. */
const createTestServer = (
  items: MarketServerOptions['items'] = {},
  options?: Parameters<typeof reportRoutes>[0],
  modules: readonly string[] = [],
) =>
  createMarketServer(routesWith(options), {
    expandModules: (chosen) => [...chosen, ...modules],
    items: {
      listing: ['demo:kicks', 'demo:other'].flatMap((sellerId) =>
        Array.from({ length: 120 }, (_, index) =>
          listingMother.build({
            id: `${sellerId}-${index}`,
            sellerId,
            status: 'live',
          }),
        ),
      ),
      ...items,
    },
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
    const query = `${WEEK}&against=similar`;

    const { days, daysBefore } = (
      await ben.get(`/api/reports/views?${query}`)
    ).json();
    const market = await gita.get(
      `/api/reports/orders?${query}&module=analytics/sales`,
    );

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

  it('has parts which are as large as they are on their own', async () => {
    const ben = await (await createTestServer()).signedIn('ben');

    const [first] = (
      await ben.get(`/api/reports/views/by/channel?${WEEK}`)
    ).json();
    const own = await ben.get(`/api/reports/views?${WEEK}&channel=${first.id}`);

    const { value, about } = own.json();
    expect(about).toBe(first.label);
    // Each day is rounded.
    expect(Math.abs(value - first.value)).toBeLessThan(8);
  });

  it('names what this market sells, and what people type to find it', async () => {
    const server = await createTestServer({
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
    });
    const ben = await server.signedIn('ben');
    const labels = async (path: string) => {
      const parts = await ben.get(`/api/reports/${path}?${WEEK}`);
      return parts.json().map(({ label }: { label: string }) => label);
    };

    expect(await labels('views/by/listing')).toEqual([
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
  });

  describe('of what there are records of', () => {
    const order = (changes: Parameters<typeof orderMother.build>[0]) =>
      orderMother.build({
        sellerId: 'demo:kicks',
        status: 'delivered',
        placedAt: '2026-03-04T10:00:00Z',
        ...changes,
      });
    const line = (listingId: string, amount: number, quantity = 1) => ({
      listingId,
      listingName: `Listing ${listingId}`,
      quantity,
      price: euros(amount),
    });
    const open = () =>
      createTestServer({
        listing: ['demo:1', 'demo:2', 'demo:3'].map((id) =>
          listingMother.build({
            id,
            sellerId: id === 'demo:3' ? 'demo:other' : 'demo:kicks',
            status: 'live',
            categoryId: id === 'demo:2' ? 'demo:boots' : 'demo:shoes',
            categoryName: id === 'demo:2' ? 'Boots' : 'Shoes',
          }),
        ),
        address: [
          addressMother.build({ id: 'demo:lisbon', country: 'Portugal' }),
          addressMother.build({ id: 'demo:bonn', country: 'Germany' }),
        ],
        order: [
          order({
            id: 'demo:a',
            buyerId: 'demo:ada',
            addressId: 'demo:lisbon',
            lines: [line('demo:1', 30, 2), line('demo:2', 20)],
            subtotal: euros(80),
          }),
          order({
            id: 'demo:b',
            buyerId: 'demo:ada',
            addressId: 'demo:bonn',
            status: 'returned',
            placedAt: '2026-03-06T10:00:00Z',
            lines: [line('demo:1', 30)],
            subtotal: euros(30),
          }),
          order({
            id: 'demo:c',
            status: 'cancelled',
            lines: [line('demo:1', 500)],
            subtotal: euros(500),
          }),
          order({
            id: 'demo:d',
            addressId: 'demo:bonn',
            placedAt: '2026-02-27T10:00:00Z',
            lines: [line('demo:2', 20)],
            subtotal: euros(20),
          }),
          order({
            id: 'demo:e',
            sellerId: 'demo:other',
            sellerName: 'Other & Sons',
            lines: [line('demo:3', 7)],
            subtotal: euros(7),
          }),
        ],
        review: [
          reviewMother.build({
            sellerId: 'demo:kicks',
            status: 'published',
            rating: 4,
            writtenAt: '2026-03-03T10:00:00Z',
          }),
        ],
        claim: [
          claimMother.build({
            id: 'demo:first',
            orderId: 'demo:a',
            status: 'open',
            openedAt: '2026-03-05T10:00:00Z',
          }),
          claimMother.build({
            id: 'demo:second',
            orderId: 'demo:b',
            status: 'decided',
            openedAt: '2026-03-06T10:00:00Z',
            answerBy: '2026-03-08T10:00:00Z',
          }),
        ],
      });
    const askAs = async (name: 'ben' | 'gita') => {
      const person = await (await open()).signedIn(name);
      return async (path: string, more = '') =>
        (await person.get(`/api/reports/${path}?${WEEK}${more}`)).json();
    };
    const values = (parts: { label: string; value: number }[]) =>
      parts.map(({ label, value }) => [label, value]);

    it('counts what a shop sold, and leaves out what was never paid', async () => {
      const ask = await askAs('ben');

      expect(await ask('revenue')).toMatchObject({
        days: [0, 0, 80, 0, 30, 0, 0],
        value: 110,
        before: 20,
      });
      expect(await ask('orders')).toMatchObject({ value: 2, before: 1 });
      expect(await ask('average-order')).toMatchObject({
        days: [null, null, 80, null, 30, null, null],
        value: 55,
      });
      expect(await ask('checkouts')).toMatchObject({ value: 3 });
    });

    it('counts everybody once, however often they buy', async () => {
      const ask = await askAs('ben');

      expect(await ask('buyers')).toMatchObject({ value: 1 });
      expect(await ask('repeat-buyers')).toMatchObject({
        days: [0, 0, 0, 0, 1, 0, 0],
        value: 1,
      });
    });

    it('says which listings, categories and countries it was', async () => {
      const ask = await askAs('ben');

      expect(values(await ask('revenue/by/listing'))).toEqual([
        ['Listing demo:1', 90],
        ['Listing demo:2', 20],
      ]);
      expect(values(await ask('orders/by/category'))).toEqual([
        ['Shoes', 2],
        ['Boots', 1],
      ]);
      expect(values(await ask('revenue/by/country'))).toEqual([
        ['Portugal', 80],
        ['Germany', 30],
      ]);
      expect(await ask('revenue', '&listing=demo:2')).toMatchObject({
        value: 20,
        before: 20,
      });
    });

    it('has everybody together for those who run the market', async () => {
      const ask = await askAs('gita');
      const sales = '&module=analytics/sales';

      expect(await ask('revenue', sales)).toMatchObject({ value: 117 });
      expect(values(await ask('orders/by/seller', sales))).toEqual([
        [expect.any(String), 2],
        ['Other & Sons', 1],
      ]);
    });

    it('guesses how somebody came here once, so parts add up', async () => {
      const ask = await askAs('gita');
      const sales = '&module=analytics/sales';

      const parts = await ask('revenue/by/channel', sales);
      const own = await ask('revenue', `${sales}&channel=${parts[0].id}`);

      const sum = parts.reduce(
        (sum: number, { value }: { value: number }) => sum + value,
        0,
      );
      expect(sum).toBe(117);
      expect(own.value).toBe(parts[0].value);
    });

    it('compares with what another shop has', async () => {
      const ask = await askAs('ben');

      expect(await ask('revenue', '&against=similar')).toMatchObject({
        value: 110,
        before: 7,
        daysBefore: [0, 0, 7, 0, 0, 0, 0],
      });
    });

    it('has no rating on days nobody wrote', async () => {
      const ask = await askAs('ben');

      expect(await ask('rating')).toMatchObject({
        days: [null, 4, null, null, null, null, null],
        value: 4,
      });
    });

    it('says how many claims were open, and not how many days they were', async () => {
      const ask = await askAs('ben');

      expect(await ask('open-claims')).toMatchObject({
        days: [0, 0, 0, 1, 2, 2, 1],
        value: 1,
      });
    });

    it('says how many who looked have bought', async () => {
      const ask = await askAs('ben');

      const { value: orders } = await ask('orders');
      const { value: views } = await ask('views');
      const { value } = await ask('conversion');

      expect(value).toBeCloseTo((100 * orders) / views, 0);
    });
  });

  describe('of who looked', () => {
    const TODAY = toDay(new Date());
    const LATELY = `from=${addDays(TODAY, -2)}&to=${TODAY}`;
    const open = async (
      hasRealPeople: boolean,
      modules = ['account/privacy'],
    ) => {
      const server = await createTestServer(
        {
          listing: ['demo:1', 'demo:2'].map((id) =>
            listingMother.build({
              id,
              title: `Listing ${id}`,
              sellerId: 'demo:kicks',
              status: 'live',
            }),
          ),
        },
        { hasRealPeople: () => hasRealPeople },
        modules,
      );
      const ben = await server.signedIn('ben');
      return {
        look: () =>
          server.visitor().ask({
            method: 'POST',
            url: '/api/markets/sneakers/tracking',
            headers: { 'content-type': 'text/plain' },
            payload: JSON.stringify({
              from: 'newsletter',
              events: ['demo:1', 'demo:1', 'demo:2'].map((id) => ({
                type: 'page-view',
                path: `/sneakers/listing/details/${id}`,
              })),
            }),
          }),
        ask: async (path: string, more = '') =>
          (await ben.get(`/api/reports/${path}?${LATELY}${more}`)).json(),
      };
    };

    it('adds what happens to the past of a demo', async () => {
      const { look, ask } = await open(false);
      const earlier = await ask('views');

      await look();

      const now = await ask('views');
      expect(now.value).toBe(earlier.value + 3);
      expect(now.days.at(-1)).toBe(earlier.days.at(-1) + 3);
      expect(now.days[0]).toBe(earlier.days[0]);
    });

    it('makes nothing up where people are real', async () => {
      const { look, ask } = await open(true);
      await look();

      // Nobody knows about the days before there was anything to count with.
      expect(await ask('views')).toMatchObject({ days: [null, null, 3] });
      expect(await ask('views', '&listing=demo:2')).toMatchObject({ value: 1 });
      expect(await ask('visitors')).toMatchObject({ value: 1, before: 0 });
      expect(await ask('visitors/by/listing')).toHaveLength(2);
      expect(await ask('views/by/source')).toEqual([
        { id: 'newsletter', label: 'Newsletter', value: 3, before: 0 },
      ]);
      expect(await ask('views/by/country')).toEqual([]);
    });

    it('says so where nobody counts something', async () => {
      const { ask } = await open(true);

      expect(await ask('searches')).toMatchObject({
        isUnknown: true,
        days: [null, null, null],
        value: 0,
      });
      expect(await ask('orders')).not.toHaveProperty('isUnknown');
      expect(await ask('views')).not.toHaveProperty('isUnknown');
    });

    it('counts nobody in a market that never asks them', async () => {
      const { ask } = await open(true, []);

      expect(await ask('views')).toMatchObject({ isUnknown: true });
      expect(await ask('conversion')).toMatchObject({ isUnknown: true });
    });
  });
});
