import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { HttpError } from '../http/http-error';
import { Body, anyObject, openObject } from '../http/schemas';
import { Domain, domains } from '../registry/domains';
import {
  Visitor,
  requirePermission,
  requireSignedIn,
} from '../session/visitor';

const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);

interface Address {
  readonly area: string;
  readonly domain: string;
  readonly page: string;
}

/** The people who run a market work on the same settings. */
const FOR_STAFF = ['studio', 'analytics', 'operations', 'platform'];
/** People and pages together. What was saved longest ago goes first. */
const MOST = 2000;

/**
 * `/settings/:area/:domain/:page` of one market, in memory. Whose they are
 * depends on the page: everybody's who runs the market, a seller's, or one
 * person's.
 */
export const settingsRoutes: FastifyPluginAsync = async (app) => {
  const saved = new Map<string, Body>();
  const keyOf = (request: FastifyRequest<{ Params: Address }>) => {
    const { market, params, visitor } = request;
    const page = `${params.area}/${params.domain}/${params.page}`;
    return [market.configuration.market, page, ownerOf(params, visitor)].join();
  };

  app.get<{ Params: Address }>(
    '/:area/:domain/:page',
    {
      onRequest: async ({ visitor, params }) =>
        requireAccess(visitor, domainOf(params), 'view'),
      schema: { response: { 200: anyObject } },
    },
    async (request) => saved.get(keyOf(request)) ?? {},
  );

  app.put<{ Params: Address; Body: Body }>(
    '/:area/:domain/:page',
    {
      onRequest: async ({ visitor, params }) =>
        requireAccess(visitor, domainOf(params), 'manage'),
      bodyLimit: 64 * 1024,
      schema: { body: openObject, response: { 200: anyObject } },
    },
    async (request) => {
      const key = keyOf(request);
      saved.delete(key);
      saved.set(key, request.body);
      const [oldest] = saved.keys();
      if (saved.size > MOST) saved.delete(oldest);
      return request.body;
    },
  );
};

/** Everybody has settings of their own where no permission is needed. */
function requireAccess(
  visitor: Visitor,
  domain: Domain,
  to: 'view' | 'manage',
): void {
  if (domain.access === 'permission') requirePermission(visitor, domain[to]);
  else requireSignedIn(visitor);
}

function ownerOf(address: Address, visitor: Visitor): string {
  if (FOR_STAFF.includes(address.area)) return '';
  const { user, sellerId } = requireSignedIn(visitor);
  const isOfSeller = domainOf(address).access === 'permission';
  return isOfSeller && sellerId ? `seller ${sellerId}` : `person ${user.id}`;
}

/** Only what is in the plan exists. */
function domainOf({ area, domain: name, page }: Address) {
  const domain = DOMAINS.get(`${area}/${name}`);
  if (!domain?.pages.includes(page)) {
    throw new HttpError(404, "This doesn't exist");
  }
  return domain;
}
