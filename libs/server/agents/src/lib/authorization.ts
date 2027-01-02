import { randomBytes } from 'node:crypto';
import { Context, Duration, Effect, Layer, Option, Redacted } from 'effect';
import { HttpServerRequest } from 'effect/http';
import { StaysUp, Unavailable } from '@marketplace/server/http';
import { Sessions } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import type { AuthOptions, OurAuth } from './our-auth';

/** Long enough to get something done, short enough to be forgotten safely. */
export const LETS_IN_FOR = Duration.days(7);

/** A server can have a few addresses. A made-up one shouldn't cost anything. */
const MOST_ADDRESSES = 20;
const ON_THIS_COMPUTER = ['localhost', '127.0.0.1', '[::1]'];

/** What signs the tokens of programs, where whoever runs the server chose it. */
export const AuthSecret = Context.Reference<Redacted.Redacted | undefined>(
  'marketplace/server/agents/AuthSecret',
  { defaultValue: () => undefined },
);

/** Lets programs in, at the address this request came to. */
export class Authorization extends Context.Service<
  Authorization,
  {
    readonly here: Effect.Effect<
      OurAuth,
      Unavailable,
      HttpServerRequest.HttpServerRequest
    >;
  }
>()('marketplace/server/agents/Authorization') {
  static readonly layer = Layer.effect(
    Authorization,
    Effect.gen(function* () {
      const storage = yield* KeptData;
      const sessions = yield* Sessions;
      const staysUp = yield* StaysUp;
      const chosen = yield* AuthSecret;
      const own = storage.records<string>('auth/own');
      const known = new Map<string, Promise<OurAuth>>();

      const secret = () => {
        if (chosen) return Redacted.value(chosen);
        const kept = own.get('secret');
        if (kept) return kept;
        const made = randomBytes(32).toString('base64url');
        own.set('secret', made);
        return made;
      };
      const isWorking = (agent: string) =>
        Effect.runPromise(
          Effect.map(sessions.findForAgent(agent), (found) => Boolean(found)),
        );
      const open = async (origin: string): Promise<OurAuth> => {
        // Most requests have nothing to do with it, and it is large.
        const { makeAuth } = await import('./our-auth');
        return makeAuth({
          origin,
          storage,
          secret: secret(),
          lasts: Duration.toSeconds(LETS_IN_FOR),
          isWorking,
          fetchClient: staysUp ? await throughNode() : throughTheEdge,
        });
      };

      return Authorization.of({
        here: Effect.gen(function* () {
          const request = yield* HttpServerRequest.HttpServerRequest;
          const url = Option.getOrUndefined(HttpServerRequest.toURL(request));
          const isSafe =
            url?.protocol === 'https:' ||
            ON_THIS_COMPUTER.includes(url?.hostname ?? '');
          if (!url || !isSafe) {
            return yield* new Unavailable({
              message: 'Agents only get in over https',
            });
          }
          const { origin } = url;
          const auth = known.get(origin) ?? open(origin);
          if (!known.has(origin)) {
            const [oldest] = known.keys();
            if (known.size >= MOST_ADDRESSES) known.delete(oldest);
            known.set(origin, auth);
          }
          return yield* Effect.promise(() => auth);
        }),
      });
    }),
  );
}

type FetchClient = AuthOptions['fetchClient'];

/** It looks up the address itself, so a name can't lead into our own network. */
const throughNode = async (): Promise<FetchClient> =>
  (await import('@better-auth/cimd/node')).fetchClientMetadataResource;

/** A Worker has no network of its own that a name could lead into. */
const throughTheEdge: FetchClient = (input, init) =>
  fetch(input, { ...init, redirect: 'manual' });
