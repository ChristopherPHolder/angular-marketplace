// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import { createTestServer } from '../testing/create-test-server';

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

  it('has other numbers for another part of the business', async () => {
    const ben = await (await createTestServer()).signedIn('ben');

    const all = await ben.get(`/api/reports/views?${WEEK}`);
    const one = await ben.get(`/api/reports/views?${WEEK}&listing=demo:1`);

    expect(one.json().value).not.toBe(all.json().value);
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
  });

  it('names what this market sells, and what people type to find it', async () => {
    const server = await createTestServer({
      items: {
        listing: [
          listingMother.build({
            id: '1',
            title: 'Runner One, blue',
            status: 'live',
            views: 90,
          }),
          listingMother.build({
            id: '2',
            title: 'Court Classic low',
            status: 'live',
            views: 40,
          }),
          listingMother.build({
            id: '3',
            title: 'Trail Pro',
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
});
