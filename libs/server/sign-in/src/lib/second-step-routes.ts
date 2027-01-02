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
  Conflict,
  maybe,
  refusals,
  sayInJson,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  confirmed,
  signedIn,
  whenConfirmed,
  whenSignedIn,
} from '@marketplace/server/session';
import { Authentication } from './authentication';
import { FrontDoor, accountIn } from './front-door';
import { SecondSteps } from './second-steps';
import { SMALL, admitted, code } from './session-schemas';
import { linkFor } from './time-codes';

const RecoveryCodes = Schema.Struct({
  recoveryCodes: maybe(Schema.Array(Schema.String)),
});

const SecondStepApi = HttpApi.make('second-step').add(
  HttpApiGroup.make('second-step')
    .add(
      HttpApiEndpoint.get('state', '/', {
        success: Schema.Struct({
          isOn: Schema.Boolean,
          codesLeft: Schema.Int,
        }),
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(Access, whenSignedIn),
      // The rest of signing in.
      HttpApiEndpoint.post('finish', '/', {
        payload: Schema.Struct({ code }),
        success: admitted,
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(BodyLimit, SMALL),
      HttpApiEndpoint.post('offerKey', '/key', {
        success: Schema.Struct({
          key: Schema.String,
          link: Schema.String,
        }).pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(Access, whenConfirmed),
      HttpApiEndpoint.put('turnOn', '/', {
        payload: Schema.Struct({ code }),
        success: RecoveryCodes,
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(BodyLimit, SMALL)
        .annotate(Access, whenConfirmed),
      HttpApiEndpoint.post('renewCodes', '/recovery-codes', {
        success: RecoveryCodes.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(Access, whenConfirmed),
      HttpApiEndpoint.delete('turnOff', '/', {
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(Access, whenConfirmed),
    )
    .prefix('/api/session/second-step')
    .middleware(FromVisitor),
);

/** The account of whoever is here. */
const mine = Effect.map(signedIn, ({ session }) => accountIn(session));

const handlers = HttpApiBuilder.group(
  SecondStepApi,
  'second-step',
  Effect.fnUntraced(function* (all) {
    const door = yield* FrontDoor;
    const secondSteps = yield* SecondSteps;
    const authentication = yield* Authentication;
    return all
      .handle('state', () => Effect.flatMap(mine, secondSteps.stateOf))
      .handle('finish', ({ payload }) =>
        door
          .finish(payload.code)
          .pipe(
            Effect.catchTag('StartAgain', ({ message }) =>
              Effect.succeed(sayInJson(410, message)),
            ),
          ),
      )
      .handle(
        'offerKey',
        Effect.fnUntraced(function* () {
          const { session, user } = yield* confirmed;
          const key = yield* secondSteps.offer(accountIn(session));
          const market = yield* authentication.market;
          const name = market
            ? (yield* market.configuration).name
            : 'Marketplace';
          return { key, link: linkFor(key, name, user.name) };
        }),
      )
      .handle(
        'turnOn',
        Effect.fnUntraced(function* ({ payload }) {
          const account = yield* mine;
          let recoveryCodes: readonly string[] | undefined;
          yield* door.guard(
            `code:${account}`,
            Effect.map(secondSteps.turnOn(account, payload.code), (codes) => {
              recoveryCodes = codes;
              return codes !== undefined;
            }),
          );
          return { recoveryCodes };
        }),
      )
      .handle(
        'renewCodes',
        Effect.fnUntraced(function* () {
          const recoveryCodes = yield* secondSteps.renewCodes(yield* mine);
          if (!recoveryCodes) {
            return yield* new Conflict({ message: 'There is no second step' });
          }
          return { recoveryCodes };
        }),
      )
      .handle('turnOff', () => Effect.flatMap(mine, secondSteps.turnOff));
  }),
);

/** `/session/second-step`: a code from an app on top of the password. */
export const secondStepRoutes = routesOf(SecondStepApi).pipe(
  Layer.provide(handlers),
);
