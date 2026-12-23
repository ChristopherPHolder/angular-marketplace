import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import {
  Body,
  HttpError,
  anyObject,
  nothing,
  openObject,
} from '@marketplace/server/http';
import { requirePermission } from '@marketplace/server/session';
import { PersonalBook } from './personal-book';
import { SETTING_LIMIT, subjectParams } from './setting-schemas';

const VIEW = 'operations.personalisation.view';
const MANAGE = 'operations.personalisation.manage';

const groupParams = {
  type: 'object',
  properties: { id: { type: 'string', pattern: '^[a-z0-9-]{1,40}$' } },
} as const;

const groupBody = {
  type: 'object',
  required: ['label', 'members'],
  properties: {
    label: { type: 'string', minLength: 1, maxLength: 60 },
    members: {
      type: 'array',
      maxItems: 1000,
      items: { type: 'string', minLength: 1, maxLength: 80 },
    },
  },
} as const;

const OWNER = '^(market|group:[a-z0-9-]{1,40}|person:[A-Za-z0-9:_-]{1,80})$';

const settingParams = {
  type: 'object',
  properties: {
    owner: { type: 'string', pattern: OWNER },
    ...subjectParams.properties,
  },
} as const;

type SettingAddress = { Params: { owner: string; subject: string } };

/** `/personal/operator`: the groups and what they get, for whoever runs a market. */
export const operatorRoutes: FastifyPluginAsync<{
  readonly book: PersonalBook;
}> = async (app, { book }) => {
  const mayLook = async (request: FastifyRequest) =>
    requirePermission(request.visitor, VIEW);
  const mayChange = async (request: FastifyRequest) =>
    requirePermission(request.visitor, MANAGE);

  app.get(
    '/',
    { onRequest: mayLook, schema: { response: { 200: anyObject } } },
    async ({ market }) => {
      const {
        groups,
        people,
        market: own,
      } = book.read(market.configuration.market);
      return {
        market: own,
        groups,
        people: [...people].map(([id, values]) => ({ id, values })),
      };
    },
  );

  /** What one person ends up with, and from where. */
  app.get<{ Params: { id: string } }>(
    '/people/:id',
    { onRequest: mayLook, schema: { response: { 200: anyObject } } },
    async ({ market, params }) =>
      book.layersFor(market.configuration.market, params.id),
  );

  app.put<{
    Params: { id: string };
    Body: { label: string; members: string[] };
  }>(
    '/groups/:id',
    {
      onRequest: mayChange,
      schema: {
        params: groupParams,
        body: groupBody,
        response: { 204: nothing },
      },
    },
    async ({ market, params, body, visitor }, reply) => {
      book.saveGroup(market.configuration.market, {
        id: params.id,
        label: body.label,
        members: [...new Set(body.members)],
      });
      market.audit.add(visitor, 'Changed a group', body.label);
      reply.code(204);
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/groups/:id',
    {
      onRequest: mayChange,
      schema: { params: groupParams, response: { 204: nothing } },
    },
    async ({ market, params, visitor }, reply) => {
      if (!book.removeGroup(market.configuration.market, params.id)) {
        throw new HttpError(404, "This group doesn't exist");
      }
      market.audit.add(visitor, 'Removed a group', params.id);
      reply.code(204);
    },
  );

  const write = (
    { market, params, visitor }: FastifyRequest<SettingAddress>,
    values?: Body,
  ) => {
    const { owner, subject } = params;
    if (!book.set(market.configuration.market, owner, subject, values)) {
      throw new HttpError(404, "This group doesn't exist");
    }
    market.audit.add(visitor, 'Changed what people get', `${owner} ${subject}`);
  };

  app.put<SettingAddress & { Body: Body }>(
    '/settings/:owner/:subject',
    {
      onRequest: mayChange,
      bodyLimit: SETTING_LIMIT,
      schema: {
        params: settingParams,
        body: openObject,
        response: { 204: nothing },
      },
    },
    async (request, reply) => {
      write(request, request.body);
      reply.code(204);
    },
  );

  app.delete<SettingAddress>(
    '/settings/:owner/:subject',
    {
      onRequest: mayChange,
      schema: { params: settingParams, response: { 204: nothing } },
    },
    async (request, reply) => {
      write(request);
      reply.code(204);
    },
  );
};
