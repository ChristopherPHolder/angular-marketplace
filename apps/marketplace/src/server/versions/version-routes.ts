import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { HttpError } from '../http/http-error';
import { anyObject, listQuery } from '../http/schemas';
import { domains } from '../registry/domains';
import {
  Visitor,
  can,
  requirePermission,
  requireSignedIn,
} from '../session/visitor';
import { OpenMarket } from '../markets/open-market';
import { SectionName, changesSchema, permissionToChange } from './sections';

const PUBLISH = 'studio.publishing.manage';
/** Everybody who works in the studio sees the draft, whatever part of it is theirs. */
const LOOK = domains
  .filter(({ module }) => module.startsWith('studio/'))
  .map(({ view }) => view);

const text = { type: 'string' } as const;
const revision = { type: 'integer', minimum: 1 } as const;
const version = {
  type: 'object',
  properties: {
    number: { type: 'integer' },
    publishedAt: text,
    by: text,
    note: text,
    sections: { type: 'array', items: text },
  },
} as const;
const draft = {
  type: 'object',
  properties: {
    revision: { type: 'integer' },
    published: anyObject,
    changes: anyObject,
    changedAt: text,
    by: text,
    problems: {
      type: 'array',
      items: { type: 'object', properties: { section: text, text } },
    },
  },
} as const;

type Changed = Readonly<Partial<Record<SectionName, unknown>>>;

/** `/draft` and `/versions` of one market: what the studio changes, and when others see it. */
export const versionRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', async ({ visitor }) => {
    requireSignedIn(visitor);
    if (!LOOK.some((permission) => can(visitor, permission))) {
      throw new HttpError(403, "You don't have access to this");
    }
  });

  app.get('/draft', { schema: { response: { 200: draft } } }, async (request) =>
    draftOf(request.market),
  );

  app.post<{ Body: { revision: number; changes: Changed } }>(
    '/draft',
    {
      bodyLimit: 512 * 1024,
      schema: {
        body: {
          type: 'object',
          required: ['revision', 'changes'],
          properties: { revision, changes: changesSchema },
        },
        response: { 200: draft },
      },
    },
    async ({ market, visitor, body }) => {
      for (const section of Object.keys(body.changes)) {
        requirePermission(visitor, permissionToChange(section as SectionName));
      }
      market.versions.save(body.revision, body.changes, nameOf(visitor));
      return draftOf(market);
    },
  );

  app.get(
    '/versions',
    {
      schema: {
        querystring: listQuery,
        response: { 200: { type: 'array', items: version } },
      },
    },
    async ({ market }) => market.versions.versions,
  );

  app.post<{ Body: { revision: number; note?: string } }>(
    '/versions',
    {
      onRequest: mayPublish,
      schema: {
        body: {
          type: 'object',
          required: ['revision'],
          properties: { revision, note: { type: 'string', maxLength: 500 } },
        },
        response: { 201: version },
      },
    },
    async ({ market, visitor, body }, reply) => {
      const { revision, note } = body;
      const published = market.versions.publish(
        revision,
        note,
        nameOf(visitor),
      );
      market.audit.add(
        visitor,
        `Published version ${published.number}`,
        market.configuration.name,
      );
      return reply.code(201).send(published);
    },
  );

  app.post<{ Params: { number: number }; Body: { revision: number } }>(
    '/versions/:number/restore',
    {
      onRequest: mayPublish,
      schema: {
        params: { type: 'object', properties: { number: { type: 'integer' } } },
        body: {
          type: 'object',
          required: ['revision'],
          properties: { revision },
        },
        response: { 200: draft },
      },
    },
    async ({ market, visitor, params, body }) => {
      market.versions.restore(body.revision, params.number, nameOf(visitor));
      return draftOf(market);
    },
  );
};

const mayPublish = async ({ visitor }: FastifyRequest) =>
  requirePermission(visitor, PUBLISH);

const nameOf = ({ user }: Visitor) => user?.name ?? '';

const draftOf = ({ versions }: OpenMarket) => ({
  ...versions.draft,
  published: versions.published,
});
