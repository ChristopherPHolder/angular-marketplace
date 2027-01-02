import { Effect, Layer, Schema } from 'effect';
import { HttpRouter, HttpServerRequest, HttpServerResponse } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  BodyLimit,
  KB,
  NotForAgents,
  Unreadable,
  clientAddress,
  makeRateLimiter,
  refusals,
  routesOf,
  sayInJson,
  textUpTo,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  Sessions,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { accountOf } from './account-of';
import { AGENTS_ADDRESS, AUTH_ADDRESS } from './addresses';
import { Authorization, LETS_IN_FOR } from './authorization';
import type { OurAuth } from './our-auth';

const METADATA = '/.well-known/oauth-protected-resource';
const SERVER = '/.well-known/oauth-authorization-server';
const OPEN_ID = '/.well-known/openid-configuration';

/** What programs need, and nothing else Better Auth would answer. */
const ADDRESSES = [
  ['GET', METADATA],
  ['GET', `${METADATA}${AGENTS_ADDRESS}`],
  ['GET', `${SERVER}${AUTH_ADDRESS}`],
  ['GET', `${OPEN_ID}${AUTH_ADDRESS}`],
  ['GET', `${AUTH_ADDRESS}${OPEN_ID}`],
  ['GET', `${AUTH_ADDRESS}/jwks`],
  ['GET', `${AUTH_ADDRESS}/oauth2/authorize`],
  ['POST', `${AUTH_ADDRESS}/oauth2/token`],
  ['POST', `${AUTH_ADDRESS}/oauth2/revoke`],
] as const;

/** Programs ask for a token once an hour, and introduce themselves once. */
const MOST_BODY = 64 * KB;

const authRoutes = HttpRouter.use(
  Effect.fnUntraced(function* (router) {
    const authorization = yield* Authorization;
    // Anybody can introduce a program without being anybody, so it has an end.
    const perAddress = yield* makeRateLimiter({
      what: 'programs',
      most: 20,
      period: '1 hour',
    });

    const answerWith = Effect.fnUntraced(
      function* (by: (auth: OurAuth, asked: Request) => Promise<Response>) {
        const request = yield* HttpServerRequest.HttpServerRequest;
        if (Number(request.headers['content-length'] ?? 0) > MOST_BODY) {
          return sayInJson(413, 'That is too much at once');
        }
        const auth = yield* authorization.here;
        const asked = yield* Effect.orDie(HttpServerRequest.toWeb(request));
        const answered = yield* Effect.promise(() => by(auth, asked));
        return HttpServerResponse.fromWeb(answered);
      },
      Effect.catchTag('Unavailable', ({ message }) =>
        Effect.succeed(sayInJson(503, message)),
      ),
    );
    const answer = answerWith((auth, asked) => auth.handler(asked));

    for (const [method, address] of ADDRESSES) {
      yield* router.add(method, address, answer);
    }
    yield* router.add(
      'POST',
      `${AUTH_ADDRESS}/oauth2/register`,
      Effect.gen(function* () {
        const address = yield* clientAddress;
        if (yield* perAddress.isBlocked(address)) {
          return sayInJson(429, 'Too many attempts. Try again later');
        }
        yield* perAddress.count(address);
        return yield* answerWith((auth, asked) => auth.introduce(asked));
      }),
    );
  }),
);

/** What the page was opened with: Better Auth signed it, so nobody changes it. */
const asking = textUpTo(8000, 1);

const ConnectionsApi = HttpApi.make('connections').add(
  HttpApiGroup.make('connections')
    .add(
      HttpApiEndpoint.post('look', '/look', {
        payload: Schema.Struct({ asking }),
        success: Schema.Struct({
          name: Schema.String,
          returnsTo: Schema.String,
          /** Whether it may work for somebody from the demo. */
          worksForDemoPeople: Schema.Boolean,
        }),
        error: refusals,
      }),
      HttpApiEndpoint.post('answer', '/', {
        payload: Schema.Struct({ asking, isAllowed: Schema.Boolean }),
        success: Schema.Struct({ goTo: Schema.String }),
        error: refusals,
      }).annotate(Access, whenSignedIn),
    )
    .annotateEndpoints(BodyLimit, 16 * KB)
    .annotateEndpoints(NotForAgents, 'Nobody but the person lets a program in')
    .prefix('/api/connections')
    .middleware(FromVisitor),
);

const tooOld = () =>
  new Unreadable({
    message: 'This question is too old. Connect again in your agent',
  });

const handlers = HttpApiBuilder.group(
  ConnectionsApi,
  'connections',
  Effect.fnUntraced(function* (all) {
    const authorization = yield* Authorization;
    const sessions = yield* Sessions;
    const whoAsks = Effect.fnUntraced(function* (question: string) {
      const auth = yield* authorization.here;
      return yield* Effect.tryPromise({
        try: () => auth.whoAsks(question),
        catch: tooOld,
      });
    });
    return all
      .handle('look', ({ payload }) =>
        Effect.map(whoAsks(payload.asking), (program) => ({
          ...program,
          worksForDemoPeople: sessions.agentsForShared,
        })),
      )
      .handle(
        'answer',
        Effect.fnUntraced(function* ({ payload }) {
          const { session } = yield* signedIn;
          const { name } = yield* whoAsks(payload.asking);
          const auth = yield* authorization.here;
          const say = (agent?: string) =>
            Effect.tryPromise({
              try: () => auth.answer(payload.asking, accountOf(session), agent),
              catch: tooOld,
            });
          if (!payload.isAllowed) return { goTo: yield* say() };
          const { id } = yield* sessions.openForAgent(
            session,
            name,
            LETS_IN_FOR,
          );
          const goTo = yield* say(id).pipe(
            Effect.onError(() => sessions.close(id)),
          );
          return { goTo };
        }),
      );
  }),
);

/**
 * How a program gets in: it finds out where to ask (`/.well-known`), introduces
 * itself, and sends the person to our page `/connect`. What they decide there
 * goes to `/api/connections`, and the program gets its token.
 */
export const authorizationRoutes = Layer.mergeAll(
  authRoutes,
  routesOf(ConnectionsApi).pipe(Layer.provide(handlers)),
);
