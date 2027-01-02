import { DateTime, Duration, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { NotFound, refusals } from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  Sessions,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { FrontDoor } from './front-door';

const Device = Schema.Struct({
  id: Schema.String,
  browser: Schema.String,
  system: Schema.String,
  kind: Schema.String,
  isThisOne: Schema.Boolean,
  openedAt: Schema.String,
  lastSeenAt: Schema.String,
});

const DevicesApi = HttpApi.make('devices').add(
  HttpApiGroup.make('devices')
    .add(
      HttpApiEndpoint.get('all', '/', {
        success: Schema.Array(Device),
        error: refusals,
      }),
      HttpApiEndpoint.post('letAgentIn', '/agents', {
        success: Schema.Struct({
          key: Schema.String,
          until: Schema.String,
        }).pipe(HttpApiSchema.status(201)),
        error: refusals,
      }),
      HttpApiEndpoint.delete('endOthers', '/', {
        success: HttpApiSchema.NoContent,
        error: refusals,
      }),
      HttpApiEndpoint.delete('end', '/:id', {
        params: { id: Schema.String },
        success: HttpApiSchema.NoContent,
        error: refusals,
      }),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix('/api/session/devices')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  DevicesApi,
  'devices',
  Effect.fnUntraced(function* (all) {
    const sessions = yield* Sessions;
    const door = yield* FrontDoor;
    return all
      .handle(
        'all',
        Effect.fnUntraced(function* () {
          const { session: current } = yield* signedIn;
          return (yield* sessions.ofTheSamePerson(current)).map(
            ({ id, device, lastSeenAt }) => ({
              ...device,
              isThisOne: id === current.id,
              openedAt: new Date(device.openedAt).toISOString(),
              lastSeenAt: new Date(lastSeenAt).toISOString(),
            }),
          );
        }),
      )
      .handle(
        'letAgentIn',
        Effect.fnUntraced(function* () {
          const { session: current } = yield* signedIn;
          const { session, key } = yield* sessions.openForAgent(
            current,
            AGENT_KEY_LASTS,
          );
          const until = DateTime.formatIso(DateTime.makeUnsafe(session.until));
          return { key, until };
        }),
      )
      .handle(
        'endOthers',
        Effect.fnUntraced(function* () {
          const { session: current } = yield* signedIn;
          for (const { id } of yield* sessions.ofTheSamePerson(current)) {
            if (id !== current.id) yield* sessions.close(id);
          }
        }),
      )
      .handle(
        'end',
        Effect.fnUntraced(function* ({ params }) {
          const { session: current } = yield* signedIn;
          const other = (yield* sessions.ofTheSamePerson(current)).find(
            ({ device }) => device.id === params.id,
          );
          if (!other) {
            return yield* new NotFound({
              message: 'Nobody is signed in there',
            });
          }
          if (other.id === current.id) yield* door.leave(other);
          else yield* sessions.close(other.id);
        }),
      );
  }),
);

/** Long enough to set something up, short enough to be forgotten safely. */
export const AGENT_KEY_LASTS = Duration.days(7);

/**
 * `/session/devices`: where somebody is signed in, and ending it from here. A
 * program they gave a key to is one of these places: `/agents` makes the key,
 * and says it this once.
 */
export const deviceRoutes = HttpApiBuilder.layer(DevicesApi).pipe(
  Layer.provide(handlers),
);
