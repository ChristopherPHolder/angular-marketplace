import '@marketplace/server/open-market';
import { FastifyPluginAsync } from 'fastify';
import {
  HttpError,
  RateLimiter,
  anyObject,
  openObject,
  pageOf,
  sourceId,
} from '@marketplace/server/http';
import { Domain, domains } from '@marketplace/server/domains';
import {
  requirePermission,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';
import { NewRequest, RequestStore } from './request-store';

const PAGE_SIZE = 24;
const TEN_MINUTES = 10 * 60 * 1000;
const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);
/** Whoever asks for this is about to look into somebody's account. */
const LOOK = 'operations/support-access/request-access-to-an-account';

/** `<area>/<domain>/<form>` */
const kind = {
  type: 'string',
  maxLength: 200,
  pattern: '^[a-z0-9-]+/[a-z0-9-]+/[a-z0-9-]+$',
} as const;

const sent = {
  type: 'object',
  required: ['id', 'kind', 'answers', 'status', 'sentAt'],
  properties: {
    id: { type: 'string' },
    kind: { type: 'string' },
    about: { type: 'string' },
    answers: anyObject,
    status: { type: 'string' },
    sentAt: { type: 'string' },
  },
} as const;

interface ListQuery {
  readonly kind?: string;
  readonly page: number;
  readonly pageSize: number;
}

/** `/requests`: asking for a test drive or a quote, and what became of it. */
export const requestRoutes: FastifyPluginAsync<{
  readonly store: RequestStore;
}> = async (app, { store }) => {
  const perSender = new RateLimiter(30, TEN_MINUTES);

  app.get<{ Querystring: ListQuery }>(
    '/',
    {
      onRequest: signedInOnly,
      schema: {
        querystring: {
          type: 'object',
          properties: {
            kind,
            page: { type: 'integer', minimum: 1, default: 1 },
            pageSize: {
              type: 'integer',
              minimum: 1,
              maximum: 100,
              default: PAGE_SIZE,
            },
          },
        },
        response: { 200: pageOf(sent) },
      },
    },
    async ({ visitor, market, query }) => {
      const { user } = requireSignedIn(visitor);
      const { page, pageSize } = query;
      const { market: name } = market.configuration;
      const found = store.of(name, user.id, query.kind);
      const start = (page - 1) * pageSize;
      const items = found.slice(start, start + pageSize);
      return { items, total: found.length, page, pageSize };
    },
  );

  // Asking doesn't take an account. Only reading it back does.
  app.post<{ Body: NewRequest }>(
    '/',
    {
      bodyLimit: 32 * 1024,
      schema: {
        body: {
          type: 'object',
          required: ['kind', 'answers'],
          properties: { kind, about: sourceId, answers: openObject },
        },
        response: { 201: sent },
      },
    },
    async ({ visitor, market, body, ip }, reply) => {
      const sender = visitor.user?.id ?? ip;
      if (perSender.isBlocked(sender)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      const domain = DOMAINS.get(body.kind.split('/').slice(0, 2).join('/'));
      if (!domain) throw new HttpError(422, 'Nobody answers this here');
      if (domain.access === 'permission') {
        requirePermission(visitor, domain.manage);
      }
      perSender.count(sender);
      if (body.kind === LOOK) {
        const { theirEMail, whyNeedLook } = body.answers;
        market.audit.addLook(visitor, String(theirEMail), String(whyNeedLook));
      }
      reply.code(201);
      return store.add(market.configuration.market, visitor.user?.id, body);
    },
  );
};
