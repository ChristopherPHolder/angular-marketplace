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
  NotFound,
  refusals,
  textUpTo,
  Does,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { Authentication } from './authentication';
import { FrontDoor } from './front-door';
import { SMALL, user } from './session-schemas';

const Company = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  role: Schema.String,
  isCurrent: Schema.Boolean,
});

const CompaniesApi = HttpApi.make('companies').add(
  HttpApiGroup.make('companies')
    .add(
      HttpApiEndpoint.get('all', '/', {
        success: Schema.Array(Company),
        error: refusals,
      }).annotate(Does, 'The companies the person can act for'),
      HttpApiEndpoint.put('actFor', '/current', {
        payload: Schema.Struct({ id: Schema.NullOr(textUpTo(200)) }),
        success: user.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(NotForAgents, 'Signing in is up to the person')
        .annotate(BodyLimit, SMALL),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix('/api/session/companies')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  CompaniesApi,
  'companies',
  Effect.fnUntraced(function* (all) {
    const door = yield* FrontDoor;
    const authentication = yield* Authentication;
    return (
      all
        .handle(
          'all',
          Effect.fnUntraced(function* () {
            const { session, user } = yield* signedIn;
            const { companies } = yield* authentication.sourceOf(
              session.signedInAt,
            );
            if (!companies) return [];
            return (yield* companies.list(session.person.id)).map((one) => ({
              ...one,
              isCurrent: one.name === user.organization,
            }));
          }),
        )
        // Acts for another company, or for nobody but themselves. It is a new
        // session, so nothing they may no longer do stays open.
        .handle(
          'actFor',
          Effect.fnUntraced(function* ({ payload }) {
            const { session } = yield* signedIn;
            const { person, signedInAt, confirmedUntil, stay } = session;
            const { companies } = yield* authentication.sourceOf(signedInAt);
            const next = companies
              ? yield* companies.actFor(person.id, payload.id ?? undefined)
              : undefined;
            if (!next) {
              return yield* new NotFound({
                message: 'You are not with that company',
              });
            }
            return yield* door.open(
              { ...next, secret: next.secret ?? person.secret },
              signedInAt,
              { confirmedUntil, stay },
            );
          }),
        )
    );
  }),
);

/** `/session/companies`: for whom somebody is here. */
export const companyRoutes = routesOf(CompaniesApi).pipe(
  Layer.provide(handlers),
);
