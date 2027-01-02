import { DateTime, Duration, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { accessRules } from '@marketplace/core/authentication/util';
import {
  BodyLimit,
  NotSignedIn,
  clientAddress,
  giveToken,
  refusals,
  textUpTo,
  Does,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  Sessions,
  Stay,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { accountRoutes } from './account-routes';
import { Authentication } from './authentication';
import { companyRoutes } from './company-routes';
import { deviceRoutes } from './device-routes';
import { FrontDoor, confirmedFromNow } from './front-door';
import { secondStepRoutes } from './second-step-routes';
import { SecondSteps } from './second-steps';
import { SMALL, admitted, password, user } from './session-schemas';

/** Only as long as the market allows, whatever a browser asks for. */
function stayFor(
  remember: boolean | undefined,
  mostDays: number,
): Stay | undefined {
  if (!mostDays || remember === undefined) return undefined;
  return remember ? Duration.toMillis(Duration.days(mostDays)) : 'while-open';
}

const SessionApi = HttpApi.make('session').add(
  HttpApiGroup.make('session')
    .add(
      HttpApiEndpoint.get('who', '/', {
        success: Schema.NullOr(user),
        error: refusals,
      }).annotate(Does, 'Who the person is, and what they may do'),
      HttpApiEndpoint.post('signIn', '/', {
        payload: Schema.Struct({
          email: textUpTo(200, 1),
          password,
          remember: Schema.optionalKey(Schema.Boolean),
        }),
        success: admitted,
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(BodyLimit, SMALL),
      HttpApiEndpoint.delete('signOut', '/', {
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(Access, whenSignedIn),
      HttpApiEndpoint.post('confirm', '/confirmation', {
        payload: Schema.Struct({ password }),
        success: Schema.Struct({ until: Schema.String }),
        error: refusals,
      })
        .annotate(NotForAgents, 'Nobody but the person knows their password')
        .annotate(BodyLimit, SMALL)
        .annotate(Access, whenSignedIn),
    )
    .prefix('/api/session')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  SessionApi,
  'session',
  Effect.fnUntraced(function* (all) {
    const sessions = yield* Sessions;
    const door = yield* FrontDoor;
    const authentication = yield* Authentication;
    return (
      all
        // Always 200: having no session is a normal answer to this question.
        .handle('who', () =>
          Effect.andThen(
            giveToken,
            Effect.map(CurrentVisitor, (visitor) => visitor.user ?? null),
          ),
        )
        .handle(
          'signIn',
          Effect.fnUntraced(function* ({ payload }) {
            const email = payload.email.trim().toLowerCase();
            const address = yield* clientAddress;
            yield* door.guesses.check(email);
            yield* door.perAddress.check(address);
            const at = yield* authentication.market;
            const market = at?.name;
            const { signIn } = yield* authentication.sourceOf(market);
            const person = yield* signIn({ email, password: payload.password });
            if (!person) {
              yield* door.guesses.count(email);
              yield* door.perAddress.count(address);
              return yield* new NotSignedIn({ message: "That doesn't match" });
            }
            yield* door.guesses.clear(email);
            const { rememberDays } = accessRules(
              at ? yield* at.configuration : {},
            );
            return yield* door.admit(person, market, {
              stay: stayFor(payload.remember, rememberDays),
            });
          }),
        )
        .handle(
          'signOut',
          Effect.fnUntraced(function* () {
            const { session } = yield* signedIn;
            // First ours, so somebody is out even when the provider doesn't answer.
            yield* door.leave(session);
            const source = yield* authentication.sourceOf(session.signedInAt);
            yield* source
              .signOut(session.person)
              .pipe(
                Effect.catchCause((cause) =>
                  Effect.logError('Signing out', cause),
                ),
              );
          }),
        )
        .handle(
          'confirm',
          Effect.fnUntraced(function* ({ payload }) {
            const { session } = yield* signedIn;
            const { id } = session.person;
            // Asking the source takes a while, so this can't be one step like for codes.
            yield* door.guesses.check(id);
            const source = yield* authentication.sourceOf(session.signedInAt);
            const isRight = yield* source.confirm(id, payload.password);
            yield* door.guard(id, Effect.succeed(isRight));
            const until = yield* confirmedFromNow;
            yield* sessions.confirm(session, until);
            return { until: DateTime.formatIso(DateTime.makeUnsafe(until)) };
          }),
        )
    );
  }),
);

/** `/session`: who is here, signing in and out, and "is it still you?". */
export const sessionRoutes = Layer.mergeAll(
  routesOf(SessionApi).pipe(Layer.provide(handlers)),
  accountRoutes,
  secondStepRoutes,
  deviceRoutes,
  companyRoutes,
).pipe(
  Layer.provide(FrontDoor.layer),
  Layer.provide([SecondSteps.layer, Authentication.layer]),
);
