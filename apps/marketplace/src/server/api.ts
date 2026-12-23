import { FastifyPluginAsync } from 'fastify';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { announceChanges } from '@marketplace/server/entities';
import { HttpError, sendError, sendMissing } from '@marketplace/server/http';
import { LiveHub } from './live/live-hub';
import { liveRoutes } from './live/live-routes';
import { tellPeople } from './live/tell-people';
import { mapRoutes } from './maps/map-routes';
import { MarketDefinition } from '@marketplace/server/markets';
import { marketListRoutes } from './markets/market-list-routes';
import { marketRoutes } from './markets/market-routes';
import { expandModules } from '@marketplace/server/domains';
import {
  SourcesFor,
  knowMarkets,
  openMarket,
} from '@marketplace/server/open-market';
import { fileRoutes, uploadRoutes } from './media/media-routes';
import { MediaStore } from './media/media-store';
import { reportRoutes } from './reports/reports-routes';
import { RequestStore } from './requests/request-store';
import { sessionRoutes } from './session/session-routes';
import { SessionStore, knowVisitors } from '@marketplace/server/session';
import { TrackedEvents } from './tracking/tracked-events';
import { trackingRoutes } from './tracking/tracking-routes';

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
  const start = (one: MarketDefinition) =>
    openMarket(one, { sourcesFor, expandModules, log: app.log });
  const open = new Map(
    markets.map((one) => [one.configuration.market, start(one)]),
  );
  const sessions = new SessionStore();
  const hub = new LiveHub();
  const media = new MediaStore();

  await knowVisitors(app, sessions);
  app.setErrorHandler(sendError);
  app.setNotFoundHandler(sendMissing);
  // Only the beacon talks in plain text.
  app.removeContentTypeParser('text/plain');

  knowMarkets(app, open);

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
  await app.register(marketRoutes, {
    prefix: '/markets/:market',
    markets: open,
    requests: new RequestStore(),
    onChange: announceChanges({
      tell: (change) => tellPeople(hub, change),
      log: app.log,
    }),
  });
};
