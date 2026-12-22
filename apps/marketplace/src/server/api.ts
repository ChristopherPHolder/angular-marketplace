import fastifyCookie from '@fastify/cookie';
import { FastifyPluginAsync } from 'fastify';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { EntityChange } from './data/entity-routes';
import { followUp } from './data/follow-up';
import { refuseForgeries } from './http/forgery';
import { HttpError, sendError, sendMissing } from './http/http-error';
import { LiveHub } from './live/live-hub';
import { liveRoutes } from './live/live-routes';
import { tellPeople } from './live/tell-people';
import { mapRoutes } from './maps/map-routes';
import { MarketDefinition } from './markets/market-definition';
import { marketListRoutes } from './markets/market-list-routes';
import { marketRoutes } from './markets/market-routes';
import { OpenMarket, SourcesFor, openMarket } from './markets/open-market';
import { fileRoutes, uploadRoutes } from './media/media-routes';
import { MediaStore } from './media/media-store';
import { reportRoutes } from './reports/reports-routes';
import { RequestStore } from './requests/request-store';
import { sessionRoutes } from './session/session-routes';
import { SessionStore } from './session/session-store';
import { readVisitor } from './session/visitor';
import { TrackedEvents } from './tracking/tracked-events';
import { trackingRoutes } from './tracking/tracking-routes';

declare module 'fastify' {
  interface FastifyRequest {
    /** Where somebody says they are, for addresses without a market. No proof of anything. */
    currentMarket: OpenMarket | undefined;
  }
}

export interface ApiOptions {
  readonly markets: readonly MarketDefinition[];
  readonly sourcesFor: SourcesFor;
  /** Who a demo can be tried as. Nobody, where real people sign in. */
  readonly demoPeople?: readonly DemoPerson[];
}

export interface DemoPerson {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: string;
}

/** Whatever else a source knows about them stays here. */
const demoPerson = {
  type: 'object',
  properties: Object.fromEntries(
    ['name', 'email', 'password', 'role'].map((name) => [
      name,
      { type: 'string' },
    ]),
  ),
} as const;

/** The backend for this one frontend: everything under `/api`. */
export const api: FastifyPluginAsync<ApiOptions> = async (
  app,
  { markets, sourcesFor, demoPeople = [] },
) => {
  const start = (one: MarketDefinition) => openMarket(one, sourcesFor, app.log);
  const open = new Map(
    markets.map((one) => [one.configuration.market, start(one)]),
  );
  const sessions = new SessionStore();
  const hub = new LiveHub();
  const media = new MediaStore();

  await app.register(fastifyCookie);
  app.setErrorHandler(sendError);
  app.setNotFoundHandler(sendMissing);
  // Only the beacon talks in plain text.
  app.removeContentTypeParser('text/plain');

  // They hold something new for every request, which the hook below puts there.
  app.decorateRequest('visitor');
  app.decorateRequest('market');
  app.decorateRequest('currentMarket');
  app.addHook('onRequest', async (request, reply) => {
    request.visitor = readVisitor(sessions, request);
    request.currentMarket = open.get(String(request.headers['x-market']));
    // Somebody's own answers. What is the same for everybody says so itself.
    reply.header('Cache-Control', 'no-store');
  });
  app.addHook('onRequest', refuseForgeries);

  await app.register(sessionRoutes, {
    prefix: '/session',
    sessions,
    authentication: (name) => {
      const market = open.get(name ?? '') ?? [...open.values()][0];
      const source =
        market?.data.service<AuthenticationSource>('authentication');
      if (!source) throw new HttpError(503, 'Nobody can sign in right now');
      return source;
    },
    onEnd: (id) => hub.closeSession(id),
  });
  await app.register(liveRoutes, { prefix: '/events', hub });
  await app.register(trackingRoutes, {
    prefix: '/tracking',
    events: new TrackedEvents(),
  });
  await app.register(fileRoutes, { prefix: '/media/files', store: media });
  await app.register(uploadRoutes, { prefix: '/media/uploads', store: media });
  await app.register(mapRoutes, { prefix: '/maps' });
  await app.register(reportRoutes, { prefix: '/reports' });

  await app.register(marketListRoutes, { markets: open, start });
  app.get(
    '/demo-people',
    { schema: { response: { 200: { type: 'array', items: demoPerson } } } },
    async (_request, reply) => {
      reply.header('Cache-Control', 'public, max-age=60');
      return demoPeople;
    },
  );
  /** Tells people about a change, and about what follows from it. */
  function announce(change: EntityChange): void {
    tellPeople(hub, change).catch((error: unknown) =>
      app.log.error(error, 'telling people'),
    );
    followUp(change).then(
      (changes) =>
        changes.forEach((next) => {
          keepWhatFollowed(next);
          announce(next);
        }),
      (error: unknown) => app.log.error(error, 'following up'),
    );
  }
  await app.register(marketRoutes, {
    prefix: '/markets/:market',
    markets: open,
    requests: new RequestStore(),
    onChange: announce,
  });
};

/** Nobody did it: a parcel arrived, or money went back by itself. */
function keepWhatFollowed({ market, kind, item, before }: EntityChange): void {
  if (before) market.history.changed({ kind, item }, before);
  else market.history.created({ kind, item });
}
