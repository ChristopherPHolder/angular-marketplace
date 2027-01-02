import { Effect, Layer, Schema } from 'effect';
import { HttpServerRequest } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { CAME_FROM } from '@marketplace/core/tracking/util';
import {
  BodyLimit,
  KB,
  WithoutToken,
  clientAddress,
  oneOf,
  refusals,
  sourceId,
  textUpTo,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  CurrentVisitor,
  FromVisitor,
  readDevice,
} from '@marketplace/server/session';
import { indexBy } from '@marketplace/toolkit/collections';
import { Traffic } from './traffic';
import { listingIn, whatWasSeen } from './what-was-seen';

const name = textUpTo(200);
const widget = name.check(Schema.isPattern(/^[a-z][a-z0-9/-]*$/));

const TrackedEvent = Schema.Union([
  Schema.Struct({ type: Schema.Literal('page-view'), path: name }),
  Schema.Struct({ type: Schema.Literal('widget-view'), widget }),
  Schema.Struct({ type: Schema.Literal('widget-click'), widget }),
  Schema.Struct({
    type: Schema.Literal('click'),
    target: name,
    listing: Schema.optionalKey(sourceId),
  }),
]);

const Tracked = Schema.Struct({
  from: oneOf(CAME_FROM),
  events: Schema.Array(TrackedEvent).check(Schema.isMaxLength(100)),
});

const TrackingApi = HttpApi.make('tracking').add(
  HttpApiGroup.make('tracking')
    .add(
      HttpApiEndpoint.post('count', '/', {
        params: inMarket,
        // Browsers send a beacon as plain text, unless they ask us for permission first.
        payload: Schema.fromJsonString(Tracked).pipe(HttpApiSchema.asText()),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(
          NotForAgents,
          'What browsers count. An agent looks at nothing',
        )
        .annotate(BodyLimit, 64 * KB)
        .annotate(WithoutToken, true),
    )
    .prefix('/api/markets/:market/tracking')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  TrackingApi,
  'tracking',
  Effect.fnUntraced(function* (all) {
    const traffic = yield* Traffic;
    return all.handle(
      'count',
      Effect.fnUntraced(function* ({ payload }) {
        const { name: market, data } = yield* CurrentMarket;
        const { sellerId } = yield* CurrentVisitor;
        const { headers } = yield* HttpServerRequest.HttpServerRequest;
        const userAgent = headers['user-agent'] ?? '';
        const ids = new Set(
          payload.events.flatMap((event) => listingIn(event) ?? []),
        );
        const listings = ids.size ? yield* data.find('listing', [...ids]) : [];
        yield* traffic.count(
          market,
          `${yield* clientAddress} ${userAgent}`,
          whatWasSeen(
            payload,
            readDevice(userAgent).kind,
            indexBy(listings, ({ id }) => id),
            sellerId,
          ),
        );
      }),
    );
  }),
);

/**
 * `POST /markets/:market/tracking`. A beacon can't add a header, so this is a
 * write without protection against forgery. All it can do is count.
 */
export const trackingRoutes = routesOf(TrackingApi).pipe(
  Layer.provide(handlers),
);
