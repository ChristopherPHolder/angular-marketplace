import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  BodyLimit,
  KB,
  WithoutToken,
  refusals,
  textUpTo,
} from '@marketplace/server/http';
import { FromVisitor } from '@marketplace/server/session';
import { TrackedEvents } from './tracked-events';

const name = textUpTo(200);

const Seen = Schema.Union([
  Schema.Struct({ type: Schema.Literal('page-view'), path: name }),
  Schema.Struct({ type: Schema.Literal('widget-view'), widget: name }),
  Schema.Struct({ type: Schema.Literal('click'), target: name }),
]);

const TrackingApi = HttpApi.make('tracking').add(
  HttpApiGroup.make('tracking')
    .add(
      HttpApiEndpoint.post('count', '/api/tracking', {
        // Browsers send a beacon as plain text, unless they ask us for permission first.
        payload: Schema.fromJsonString(
          Schema.Array(Seen).check(Schema.isMaxLength(100)),
        ).pipe(HttpApiSchema.asText()),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(BodyLimit, 64 * KB)
        .annotate(WithoutToken, true),
    )
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  TrackingApi,
  'tracking',
  Effect.fnUntraced(function* (all) {
    const events = yield* TrackedEvents;
    return all.handle('count', ({ payload }) =>
      Effect.forEach(payload, events.add, { discard: true }),
    );
  }),
);

/**
 * `POST /tracking`. A beacon can't add a header, so this is a write without
 * protection against forgery. All it can do is count.
 */
export const trackingRoutes = HttpApiBuilder.layer(TrackingApi).pipe(
  Layer.provide(handlers),
);
