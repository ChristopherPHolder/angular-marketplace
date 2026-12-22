import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { HttpError } from '../http/http-error';
import { Body, anyObject, openObject } from '../http/schemas';
import { Domain, domains } from '../registry/domains';
import { requirePermission } from '../session/visitor';

const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);

interface Address {
  readonly area: string;
  readonly domain: string;
  readonly page: string;
}

/**
 * `/settings/:area/:domain/:page` of one market. In memory, and never more than
 * one object per page in the plan.
 */
export const settingsRoutes: FastifyPluginAsync = async (app) => {
  const saved = new Map<string, Body>();
  const keyOf = ({ market, params }: FastifyRequest<{ Params: Address }>) =>
    `${market.configuration.market} ${params.area}/${params.domain}/${params.page}`;

  app.get<{ Params: Address }>(
    '/:area/:domain/:page',
    {
      onRequest: async ({ visitor, params }) =>
        requirePermission(visitor, domainOf(params).view),
      schema: { response: { 200: anyObject } },
    },
    async (request) => saved.get(keyOf(request)) ?? {},
  );

  app.put<{ Params: Address; Body: Body }>(
    '/:area/:domain/:page',
    {
      onRequest: async ({ visitor, params }) =>
        requirePermission(visitor, domainOf(params).manage),
      bodyLimit: 64 * 1024,
      schema: { body: openObject, response: { 200: anyObject } },
    },
    async (request) => {
      saved.set(keyOf(request), request.body);
      return request.body;
    },
  );
};

/** Only what is in the plan exists. */
function domainOf({ area, domain: name, page }: Address) {
  const domain = DOMAINS.get(`${area}/${name}`);
  if (!domain?.pages.includes(page)) {
    throw new HttpError(404, "This doesn't exist");
  }
  return domain;
}
