// @vitest-environment node
import { Effect } from 'effect';
import { ENTITY_RULES } from '@marketplace/server/entities';
import { createTestServer } from './testing/create-test-server';
import { readPlan } from './testing/plan';

describe('api', () => {
  it('lists the markets', async () => {
    const answer = await (await createTestServer())
      .visitor()
      .get('/api/markets');

    expect(answer.json()).toMatchObject([
      { market: 'sneakers', preset: 'clean shop' },
      { market: 'homes' },
    ]);
  });

  it('says who can be tried out, and not who the real accounts are', async () => {
    const answer = await (await createTestServer())
      .visitor()
      .get('/api/demo-people');

    // Nobody set any: a client's own server has none.
    expect(answer.json()).toEqual([]);
  });

  it('tells a browser how a market is set up, but not where its data is', async () => {
    const server = await createTestServer({
      items: { listing: [] },
      sources: { listing: [{ use: 'demo' }] },
    });

    const answer = await server
      .visitor()
      .get('/api/markets/sneakers/configuration');

    expect(answer.json()).toMatchObject({ market: 'sneakers' });
    expect(answer.json().modules).toContain('listing/details');
    expect(answer.json()).not.toHaveProperty('sources');
    expect(answer.headers['cache-control']).toContain('public');
    expect(answer.headers['set-cookie']).toBeUndefined();
  });

  it('sends a market with all texts of its language', async () => {
    const server = await createTestServer({
      services: {
        localization: {
          translation: () =>
            Effect.succeed({
              language: 'en',
              texts: { Active: 'Here', Bag: 'Bag' },
            }),
        },
      },
    });

    const answer = await server
      .visitor()
      .get('/api/markets/sneakers/configuration');

    expect(answer.json().texts).toMatchObject({
      Active: 'Here',
      Bag: 'Basket',
    });
  });

  it("gives a market's own words only in its own language", async () => {
    const client = (await createTestServer()).visitor();
    const textsIn = async (language: string) =>
      (await client.get(`/api/markets/sneakers/texts/${language}`)).json();

    expect((await textsIn('en-GB')).texts['Bag']).toBe('Basket');
    expect((await textsIn('de')).texts['Bag']).not.toBe('Basket');
    expect(await textsIn('tlh')).toHaveProperty('message');
  });

  it.each(['/api/nothing', '/api/markets/moon/configuration'])(
    'answers %s in JSON as well',
    async (url) => {
      const answer = await (await createTestServer()).visitor().get(url);

      expect(answer.statusCode).toBe(404);
      expect(answer.json()).toHaveProperty('message');
    },
  );

  it('asks only for permissions the plan has, or gets later', () => {
    const planned = new Set(
      readPlan()
        .everyModule.map((module) => module.replace('/', '.'))
        .flatMap((domain) => [`${domain}.view`, `${domain}.manage`]),
    );
    const asked = Object.values(ENTITY_RULES)
      .flatMap(({ read, create, staff }) => [read, create, staff].flat())
      .filter((one) => one.includes('.'));

    expect(asked.filter((one) => !planned.has(one))).toEqual([]);
  });
});
