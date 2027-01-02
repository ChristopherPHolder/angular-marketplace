import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { NotFound, refusals, Does, routesOf } from '@marketplace/server/http';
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
      }).annotate(Does, 'Where the person is signed in, agents included'),
      HttpApiEndpoint.delete('endOthers', '/', {
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Signs the person out everywhere but here'),
      HttpApiEndpoint.delete('end', '/:id', {
        params: { id: Schema.String },
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Signs them out in one place, by its id'),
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

/**
 * `/session/devices`: where somebody is signed in, and ending it from here. A
 * program they let in is one of these places.
 */
export const deviceRoutes = routesOf(DevicesApi).pipe(Layer.provide(handlers));
