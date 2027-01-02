import { Effect, Layer } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  PersonalLayers,
  isOwnSubject,
} from '@marketplace/core/configuration/util';
import {
  Body,
  BodyLimit,
  Forbidden,
  Invalid,
  answerOf,
  openFields,
  refusals,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { operatorRoutes } from './operator-routes';
import { PersonalBook } from './personal-book';
import { SETTING_LIMIT, subject } from './setting-schemas';

const params = { ...inMarket, subject };

const PersonalApi = HttpApi.make('personal').add(
  HttpApiGroup.make('personal')
    .add(
      HttpApiEndpoint.get('all', '/', {
        params: inMarket,
        success: answerOf<PersonalLayers>(),
        error: refusals,
      }).annotate(
        Does,
        'What the person set up for themselves in a market, and what their groups give them',
      ),
      HttpApiEndpoint.put('save', '/own/:subject', {
        params,
        payload: openFields,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(
          Does,
          'Sets up something for the person alone, by subject. `personal.all` has the subjects in use',
        )
        .annotate(Access, whenSignedIn)
        .annotate(BodyLimit, SETTING_LIMIT),
      HttpApiEndpoint.delete('forget', '/own/:subject', {
        params,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Gives it back to what everybody has')
        .annotate(Access, whenSignedIn),
    )
    .prefix('/api/markets/:market/personal')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  PersonalApi,
  'personal',
  Effect.fnUntraced(function* (all) {
    const book = yield* PersonalBook;
    const save = Effect.fnUntraced(function* (subject: string, values?: Body) {
      if (!isOwnSubject(subject)) {
        return yield* new Forbidden({ message: "That isn't yours to set" });
      }
      const { user } = yield* signedIn;
      const { name } = yield* CurrentMarket;
      if (!(yield* book.set(name, `person:${user.id}`, subject, values))) {
        return yield* new Invalid({ message: 'That is too many settings' });
      }
    });
    return all
      .handle(
        'all',
        Effect.fnUntraced(function* () {
          const { name } = yield* CurrentMarket;
          const { user } = yield* CurrentVisitor;
          return yield* book.layersFor(name, user?.id);
        }),
      )
      .handle('save', ({ params, payload }) => save(params.subject, payload))
      .handle('forget', ({ params }) => save(params.subject));
  }),
);

/**
 * `/personal` of a market. Everything here belongs to whoever asks, so it
 * carries `no-store`, like every answer that doesn't say otherwise.
 */
export const personalRoutes = Layer.mergeAll(
  routesOf(PersonalApi).pipe(Layer.provide(handlers)),
  operatorRoutes,
);
