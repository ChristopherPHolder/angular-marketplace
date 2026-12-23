// @vitest-environment node
import { marketInAddress } from '@marketplace/server/open-market';
import { createMarketServer } from '@marketplace/server/testing';
import { configurationRoutes } from './configuration-routes';
import { marketListRoutes } from './market-list-routes';

const createTestServer = () =>
  createMarketServer(
    async (app, { markets, start }) => {
      await app.register(marketListRoutes, { markets, start });
      await app.register(
        async (market) => {
          market.addHook('onRequest', marketInAddress(markets));
          await market.register(configurationRoutes);
        },
        { prefix: '/markets/:market' },
      );
    },
    { prefix: '' },
  );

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
  it('opens a market that does business like another one', async () => {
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
    const listed = await elif.get('/api/markets');
    expect(listed.json()).toHaveLength(3);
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
