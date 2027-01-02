// @vitest-environment node
import { Layer } from 'effect';
import { createMarketServer } from '@marketplace/server/testing';
import { configurationRoutes } from './configuration-routes';
import { marketListRoutes } from './market-list-routes';
import { versionRoutes } from './version-routes';

const createTestServer = () =>
  createMarketServer(
    Layer.mergeAll(marketListRoutes, configurationRoutes, versionRoutes),
  );

const OPENING = '/api/markets/boats/opening';

const BOATS = {
  market: 'boats',
  name: 'Boats',
  description: 'Boats and what belongs to them.',
  language: 'de',
  currency: 'CHF',
  preset: 'magazine',
  like: 'homes',
};

describe('list of markets', () => {
  it('starts a market that does business like another one', async () => {
    const elif = await (await createTestServer()).signedIn('elif');

    const answer = await elif.post('/api/markets', BOATS);

    expect(answer.statusCode).toBe(201);
    expect(answer.json()).toMatchObject({ market: 'boats', name: 'Boats' });
    const configuration = (
      await elif.get('/api/markets/boats/configuration')
    ).json();
    expect(configuration).toMatchObject({ language: 'de', currency: 'CHF' });
    expect(configuration.modules).toContain('purchase/bag');
    expect(configuration.pages).toHaveProperty(['discovery/landing/landing']);
    // The other market has words of its own.
    expect(configuration.texts['Bag']).not.toBe('Basket');
  });

  it('keeps a new market to the people who run markets until one opens it', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const ada = await server.signedIn('ada');
    await elif.post('/api/markets', BOATS);

    expect((await elif.get('/api/markets')).json()).toHaveLength(2);
    expect((await elif.get('/api/unopened-markets')).json()).toMatchObject([
      { market: 'boats', name: 'Boats' },
    ]);
    expect((await ada.get('/api/unopened-markets')).statusCode).toBe(403);
    for (const somebody of [ada, server.visitor()]) {
      const answer = await somebody.get('/api/markets/boats/configuration');
      expect(answer.statusCode).toBe(404);
    }
    const forStaff = await elif.get('/api/markets/boats/configuration');
    expect(forStaff.headers['cache-control']).toContain('no-store');
    expect((await ada.post(OPENING, { revision: 1 })).statusCode).toBe(403);

    const opened = await elif.post(OPENING, { revision: 1 });

    expect(opened.json()).toMatchObject({ isOpen: true });
    const forEverybody = await ada.get('/api/markets/boats/configuration');
    expect(forEverybody.statusCode).toBe(200);
    expect(forEverybody.headers['cache-control']).toContain('public');
    expect((await elif.get('/api/markets')).json()).toHaveLength(3);
    expect((await elif.get('/api/unopened-markets')).json()).toEqual([]);
  });

  it('opens a market with everything that was set up', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    await elif.post('/api/markets', BOATS);
    const draft = await elif.post('/api/markets/boats/draft', {
      revision: 1,
      changes: { name: 'Old boats' },
    });
    expect(draft.json()).toMatchObject({ isOpen: false, revision: 2 });

    expect((await elif.post(OPENING, { revision: 1 })).statusCode).toBe(409);
    await elif.post(OPENING, { revision: 2 });

    const seen = await server.visitor().get('/api/markets/boats/configuration');
    expect(seen.json().name).toBe('Old boats');
    expect((await elif.get('/api/markets/boats/draft')).json().changes).toEqual(
      {},
    );
  });

  it('opens nothing that people could not read', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    await elif.post('/api/markets', BOATS);
    await elif.post('/api/markets/boats/draft', {
      revision: 1,
      changes: {
        theme: { 'color-text': '#ffffff', 'color-background': '#ffffff' },
      },
    });

    const answer = await elif.post(OPENING, { revision: 2 });

    expect(answer.statusCode).toBe(422);
    expect((await elif.get('/api/markets')).json()).toHaveLength(2);
  });

  it.each([
    ['homes', 409],
    ['api', 400],
    ['../homes', 400],
    ['Boats', 400],
  ])('takes no address like %s', async (market, statusCode) => {
    const elif = await (await createTestServer()).signedIn('elif');

    const answer = await elif.post('/api/markets', { ...BOATS, market });

    expect(answer.statusCode).toBe(statusCode);
  });

  it.each([{ preset: 'a shed' }, { like: 'moon' }])(
    'starts from nothing but what there is, not %o',
    async (from) => {
      const elif = await (await createTestServer()).signedIn('elif');

      const answer = await elif.post('/api/markets', { ...BOATS, ...from });

      expect(answer.statusCode).toBe(400);
    },
  );

  it('is only for people who run markets', async () => {
    const server = await createTestServer();
    const ada = await server.signedIn('ada');

    expect((await ada.post('/api/markets', BOATS)).statusCode).toBe(403);
    expect((await ada.get('/api/presets')).statusCode).toBe(403);
    expect((await server.visitor().get('/api/presets')).statusCode).toBe(401);
  });

  it('tells what every preset is made of', async () => {
    const elif = await (await createTestServer()).signedIn('elif');

    const presets = (await elif.get('/api/presets')).json();

    expect(presets).toContainEqual({
      name: 'app-like',
      about: expect.stringContaining('tabs'),
      configuration: expect.objectContaining({ frame: 'bottom-tabs' }),
    });
  });
});
