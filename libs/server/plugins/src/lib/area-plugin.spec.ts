// @vitest-environment node
import fastify from 'fastify';
import {
  AreaMarket,
  AreaPlugin,
  AreaPluginOptions,
  registerAreaPlugins,
} from './area-plugin';

describe(registerAreaPlugins, () => {
  it('gives every area an address of its own and the market asked for', async () => {
    const app = fastify();
    const nameOfMarket: AreaPlugin = async (routes, { marketOf }) => {
      routes.get('/', async (request) => ({
        market: marketOf(request).configuration.market,
      }));
    };

    await registerAreaPlugins(
      app,
      [
        { area: 'documents', plugin: nameOfMarket },
        { area: 'venues', plugin: nameOfMarket },
      ],
      optionsFor({ configuration: { market: 'homes' } } as AreaMarket),
    );

    for (const url of ['/areas/documents', '/areas/venues']) {
      expect((await app.inject(url)).json()).toEqual({ market: 'homes' });
    }
  });

  it("keeps an area's hooks away from the others", async () => {
    const app = fastify();
    const closed: AreaPlugin = async (routes) => {
      routes.addHook('onRequest', async (_request, reply) =>
        reply.code(403).send(),
      );
      routes.get('/', async () => 'secret');
    };
    const open: AreaPlugin = async (routes) => {
      routes.get('/', async () => 'hello');
    };

    await registerAreaPlugins(
      app,
      [
        { area: 'finance', plugin: closed },
        { area: 'venues', plugin: open },
      ],
      optionsFor({} as AreaMarket),
    );

    expect((await app.inject('/areas/finance')).statusCode).toBe(403);
    expect((await app.inject('/areas/venues')).body).toBe('hello');
  });

  const optionsFor = (market: AreaMarket): AreaPluginOptions => ({
    marketOf: () => market,
    markets: () => [market],
    listen: () => undefined,
    check: () => undefined,
  });
});
