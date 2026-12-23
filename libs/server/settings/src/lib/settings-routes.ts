import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import {
  Body,
  HttpError,
  anyObject,
  openObject,
} from '@marketplace/server/http';
import { OpenMarket } from '@marketplace/server/open-market';
import { Domain, domains } from '@marketplace/server/domains';
import {
  Visitor,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { FIRST_ROWS } from './first-rows';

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
/** What the server knows itself. Nobody can change it, whatever they may do. */
const WRITTEN_BY_THE_SERVER: Readonly<
  Record<string, (market: OpenMarket) => readonly object[]>
> = {
  'operations/audit/audit-log': ({ audit }) => audit.lines,
  'operations/support-access/access-log': ({ audit }) => audit.looks,
  'operations/system/service-status': () => [],
  'operations/system/background-jobs': () => [],
};
/** People and pages together. What was saved longest ago goes first. */
const MOST = 2000;

/**
 * `/settings/:area/:domain/:page` of one market, in memory. Whose they are
 * depends on the page: everybody's who runs the market, a seller's, or one
 * person's. A list starts with its first rows, until somebody changes it.
 */
export const settingsRoutes: FastifyPluginAsync = async (app) => {
  const saved = new Map<string, Body>();
  const keyOf = (request: FastifyRequest<{ Params: Address }>) => {
    const { market, params, visitor } = request;
    return [
      market.configuration.market,
      pathOf(params),
      ownerOf(params, visitor),
    ].join();
  };

  app.get<{ Params: Address }>(
    '/:area/:domain/:page',
    {
      onRequest: async ({ visitor, params }) =>
        requireAccess(visitor, domainOf(params), 'view'),
      schema: { response: { 200: anyObject } },
    },
    async (request) =>
      saved.get(keyOf(request)) ??
      startOf(pathOf(request.params), request.market),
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
      const { market, params, visitor } = request;
      if (Object.hasOwn(WRITTEN_BY_THE_SERVER, pathOf(params))) {
        throw new HttpError(403, 'Nobody can change this');
      }
      const key = keyOf(request);
      saved.delete(key);
      saved.set(key, request.body);
      const [oldest] = saved.keys();
      if (saved.size > MOST) saved.delete(oldest);
      if (FOR_STAFF.includes(params.area)) {
        market.audit.add(visitor, 'Changed the settings', titleOf(params.page));
      }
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

const pathOf = ({ area, domain, page }: Address) => `${area}/${domain}/${page}`;

/** `reply-templates` → `Reply templates` */
const titleOf = (page: string) =>
  page.charAt(0).toUpperCase() + page.slice(1).replaceAll('-', ' ');

function startOf(page: string, market: OpenMarket): Body {
  const first = FIRST_ROWS[page];
  const written = WRITTEN_BY_THE_SERVER[page]?.(market) ?? [];
  return first ? { rows: [...written, ...first] } : {};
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
