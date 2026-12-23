import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { HttpError, anyObject, listQuery } from '@marketplace/server/http';
import { domains } from '@marketplace/server/domains';
import {
  Visitor,
  can,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { OpenMarket } from '@marketplace/server/open-market';
import {
  SectionName,
  changesSchema,
  permissionToChange,
} from '@marketplace/server/versions';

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
const plan = {
  type: 'object',
  properties: {
    at: text,
    by: text,
    note: text,
    sections: { type: 'array', items: text },
  },
} as const;
const note = { type: 'string', maxLength: 500 } as const;
const versionNumber = {
  type: 'object',
  properties: { number: { type: 'integer' } },
} as const;
const draft = {
  type: 'object',
  properties: {
    plan,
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
          properties: { revision, note },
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

  app.get<{ Params: { number: number } }>(
    '/versions/:number',
    { schema: { params: versionNumber, response: { 200: anyObject } } },
    async ({ market, params }) =>
      market.versions.configurationOf(params.number),
  );

  app.put<{ Body: { revision: number; at: string; note?: string } }>(
    '/plan',
    {
      onRequest: mayPublish,
      schema: {
        body: {
          type: 'object',
          required: ['revision', 'at'],
          properties: {
            revision,
            note,
            at: { type: 'string', format: 'date-time' },
          },
        },
        response: { 200: plan },
      },
    },
    async ({ market, visitor, body }) => {
      const { revision, at, note } = body;
      const planned = market.versions.schedule(
        revision,
        at,
        note,
        nameOf(visitor),
      );
      market.audit.add(
        visitor,
        `Planned a version for ${planned.at}`,
        market.configuration.name,
      );
      return planned;
    },
  );

  app.delete(
    '/plan',
    { onRequest: mayPublish },
    async ({ market, visitor }, reply) => {
      market.versions.cancelPlan();
      market.audit.add(
        visitor,
        'Cancelled the planned version',
        market.configuration.name,
      );
      return reply.code(204).send();
    },
  );

  app.post<{ Params: { number: number }; Body: { revision: number } }>(
    '/versions/:number/restore',
    {
      onRequest: mayPublish,
      schema: {
        params: versionNumber,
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
  plan: versions.plan,
  published: versions.published,
});
