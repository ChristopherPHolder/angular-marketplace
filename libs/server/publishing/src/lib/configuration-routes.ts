import { FastifyPluginAsync } from 'fastify';
import { runningTests } from '@marketplace/core/experiments/util';
import { anyObject } from '@marketplace/server/http';
import { translate } from '@marketplace/server/texts';

/**
 * The same for everybody, so a proxy may keep it for a moment. A browser asks
 * again: whoever just published something wants to see it.
 */
const PUBLIC = 'public, max-age=0, s-maxage=60, stale-while-revalidate=600';

const text = { type: 'string' } as const;
const list = { type: 'array', items: anyObject } as const;
const values = { type: 'object', additionalProperties: text } as const;

/** Everything a browser gets to know about a market. Never where its data comes from. */
const configuration = {
  type: 'object',
  properties: {
    market: text,
    name: text,
    language: text,
    currency: text,
    theme: values,
    texts: values,
    modules: { type: 'array', items: text },
    rules: anyObject,
    catalog: anyObject,
    things: anyObject,
    navigation: list,
    frame: text,
    frameOptions: anyObject,
    pages: anyObject,
    interactions: values,
    notifications: list,
    experiments: values,
    consent: anyObject,
    selling: anyObject,
    legal: anyObject,
    addresses: anyObject,
    identity: anyObject,
    tests: list,
  },
} as const;

/** `/configuration` and `/texts/:language` of one market: what every visitor's app starts with. */
export const configurationRoutes: FastifyPluginAsync = async (app) => {
  app.get(
    '/configuration',
    { schema: { response: { 200: configuration } } },
    async ({ market }, reply) => {
      const { configuration } = market;
      // With every text of its language, because the app asks for no more of it.
      const { texts } = await translate(market, configuration.language);
      reply.header('Cache-Control', PUBLIC);
      // Search and groups of people stay here: the server is who uses them.
      const today = new Date().toISOString().slice(0, 10);
      const tests = runningTests(configuration.tests, today);
      return { ...configuration, texts, tests };
    },
  );

  app.get<{ Params: { language: string } }>(
    '/texts/:language',
    {
      schema: {
        response: {
          200: {
            type: 'object',
            properties: { language: text, texts: values },
          },
        },
      },
    },
    async ({ market, params }, reply) => {
      const translation = await translate(market, params.language);
      reply.header('Cache-Control', PUBLIC);
      return translation;
    },
  );
};
