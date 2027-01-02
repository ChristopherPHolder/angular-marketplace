import { ByteSize, Effect, Layer } from 'effect';
import {
  HttpIncomingMessage,
  HttpServerRequest,
  HttpServerResponse,
} from 'effect/http';
import { HttpApiMiddleware } from 'effect/http-api';
import {
  BodyLimit,
  WithoutToken,
  inOurWords,
  refusals,
  refuseForgeries,
  ruleOf,
} from '@marketplace/server/http';
import { Access, checkAccess } from './access';
import { Sessions } from './sessions';
import { CurrentVisitor, InNameOf, SESSION_COOKIE, visitorOf } from './visitor';

/**
 * In front of every endpoint: it knows who sent a request, no other site can
 * send one in somebody's name, and what goes wrong is said in our words. Add it
 * last to a group, so it is asked first.
 */
export class FromVisitor extends HttpApiMiddleware.Service<
  FromVisitor,
  { provides: CurrentVisitor }
>()('marketplace/server/session/FromVisitor', { error: refusals }) {
  static readonly layer = Layer.effect(
    FromVisitor,
    Effect.gen(function* () {
      const sessions = yield* Sessions;
      return FromVisitor.of((endpointEffect, { endpoint }) =>
        Effect.gen(function* () {
          const { cookies } = yield* HttpServerRequest.HttpServerRequest;
          const inNameOf = yield* InNameOf;
          const session = inNameOf
            ? undefined
            : yield* sessions.find(cookies[SESSION_COOKIE]);
          const answer = Effect.gen(function* () {
            if (!inNameOf && !ruleOf(endpoint, WithoutToken)) {
              yield* refuseForgeries;
            }
            yield* checkAccess(ruleOf(endpoint, Access));
            return yield* endpointEffect;
          });
          return yield* Effect.provideService(
            answer,
            CurrentVisitor,
            inNameOf ?? (session ? visitorOf(session) : {}),
          );
        }).pipe(
          Effect.provideService(
            HttpIncomingMessage.MaxBodySize,
            ByteSize.bytes(ruleOf(endpoint, BodyLimit)),
          ),
          inOurWords,
          Effect.map(privately),
        ),
      );
    }),
  );
}

/** Somebody's own answers. What is the same for everybody says so itself. */
const privately = (response: HttpServerResponse.HttpServerResponse) =>
  response.headers['cache-control']
    ? response
    : HttpServerResponse.setHeader(response, 'Cache-Control', 'no-store');
