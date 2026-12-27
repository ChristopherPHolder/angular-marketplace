import { createHash, randomBytes } from 'node:crypto';
import { Clock, Context, Duration, Effect, Layer, Schema } from 'effect';
import { HttpServerRequest } from 'effect/http';
import { SessionUser } from '@marketplace/core/session/util';
import {
  Invalid,
  RateLimiter,
  TooMany,
  clearCookie,
  makeRateLimiter,
  setCookie,
} from '@marketplace/server/http';
import {
  CurrentVisitor,
  OpenSession,
  Person,
  SESSION_COOKIE,
  Sessions,
  Stay,
  visitorOf,
} from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { SecondSteps } from './second-steps';

const CONFIRMED_FOR = Duration.minutes(10);
const TIME_FOR_THE_CODE = Duration.minutes(5);

/** Which half-finished sign-in belongs to this browser. */
const WAITING_COOKIE = 'signing-in';

/** Scripts never see these. A link on another site may lead somebody here. */
const COOKIE = { httpOnly: true, sameSite: 'lax' } as const;

/** Somebody who proved the first half. */
interface Waiting {
  readonly person: Person;
  readonly market: string | undefined;
  readonly admission: Admission;
  readonly until: number;
}

interface Admission {
  /** Until then sensitive changes don't ask for the password. */
  readonly confirmedUntil?: number;
  /** What somebody asked for. Without it, the usual time. */
  readonly stay?: Stay;
}

export type Admitted = SessionUser | { readonly needs: 'code' };

/** The first half was too long ago, or in another browser. */
export class StartAgain extends Schema.TaggedError<StartAgain>()('StartAgain', {
  message: Schema.String,
}) {}

/** While somebody's request is answered: they get cookies with it. */
type AtTheDoor<A, E = never> = Effect.Effect<
  A,
  E,
  CurrentVisitor | HttpServerRequest.HttpServerRequest
>;

/** Everybody comes in here, however they proved who they are. */
export class FrontDoor extends Context.Service<
  FrontDoor,
  {
    /** By account, address or whatever else somebody guesses for. */
    readonly guesses: RateLimiter;
    readonly perAddress: RateLimiter;
    /** A session, or the question for the code when they asked us to protect them. */
    readonly admit: (
      person: Person,
      market: string | undefined,
      admission?: Admission,
    ) => AtTheDoor<Admitted>;
    /** The second half, only in the browser that did the first. */
    readonly finish: (
      code: string,
    ) => AtTheDoor<Admitted, StartAgain | Invalid | TooMany>;
    /** Always a new session, which takes the place of the one this browser had. */
    readonly open: (
      person: Person,
      market: string | undefined,
      admission?: Admission,
    ) => AtTheDoor<SessionUser>;
    readonly leave: (session: OpenSession) => AtTheDoor<void>;
    /** Lets somebody guess a few times. Fails when it's wrong, or too often. */
    readonly guard: (
      what: string,
      isRight: Effect.Effect<boolean>,
    ) => Effect.Effect<void, Invalid | TooMany>;
  }
>()('marketplace/server/sign-in/FrontDoor') {
  static readonly layer = Layer.effect(
    FrontDoor,
    Effect.gen(function* () {
      const sessions = yield* Sessions;
      const secondSteps = yield* SecondSteps;
      const guesses = yield* makeRateLimiter({
        what: 'guesses',
        most: 5,
        period: '5 minutes',
      });
      const perAddress = yield* makeRateLimiter({
        what: 'per-address',
        most: 30,
        period: '5 minutes',
      });
      // The second half is another request, and may reach another server.
      // By the hash of what the browser holds, as with sessions.
      const waiting = (yield* KeptData).records<Waiting>('sign-in/waiting');

      const forgetOld = Effect.map(Clock.currentTimeMillis, (now) => {
        for (const [id, { until }] of waiting.entries()) {
          if (until <= now) waiting.delete(id);
        }
      });

      const guard = Effect.fnUntraced(function* (
        what: string,
        isRight: Effect.Effect<boolean>,
      ) {
        yield* guesses.check(what);
        if (yield* isRight) return yield* guesses.clear(what);
        yield* guesses.count(what);
        return yield* noMatch();
      });

      const open = Effect.fn('FrontDoor.open')(function* (
        person: Person,
        market: string | undefined,
        { confirmedUntil = 0, stay }: Admission = {},
      ) {
        const { session: before } = yield* CurrentVisitor;
        if (before) yield* sessions.close(before.id);
        const { headers } = yield* HttpServerRequest.HttpServerRequest;
        const { session, token } = yield* sessions.open(
          person,
          market,
          headers['user-agent'],
          stay,
        );
        yield* sessions.confirm(session, confirmedUntil);
        yield* setCookie(SESSION_COOKIE, token, {
          ...COOKIE,
          // Without an age, a cookie is gone when the browser closes.
          ...(stay !== 'while-open' && { maxAge: stay ?? sessions.length }),
        });
        return visitorOf(session).user;
      });

      return FrontDoor.of({
        guesses,
        perAddress,
        guard,
        open,
        admit: Effect.fn('FrontDoor.admit')(function* (
          person,
          market,
          admission = {},
        ) {
          const { isOn } = yield* secondSteps.stateOf(
            accountOf(person, market),
          );
          if (person.isShared || !isOn) {
            return yield* open(person, market, admission);
          }
          yield* forgetOld;
          const now = yield* Clock.currentTimeMillis;
          const id = randomBytes(32).toString('base64url');
          const until = now + Duration.toMillis(TIME_FOR_THE_CODE);
          waiting.set(hashOf(id), { person, market, admission, until });
          yield* setCookie(WAITING_COOKIE, id, {
            ...COOKIE,
            maxAge: TIME_FOR_THE_CODE,
          });
          return { needs: 'code' } as const;
        }),
        finish: Effect.fn('FrontDoor.finish')(function* (code) {
          yield* forgetOld;
          const { cookies } = yield* HttpServerRequest.HttpServerRequest;
          const id = hashOf(cookies[WAITING_COOKIE] ?? '');
          const half = waiting.get(id);
          if (!half) {
            return yield* new StartAgain({
              message: 'Start again with your password',
            });
          }
          const { person, market, admission } = half;
          const account = accountOf(person, market);
          yield* guard(`code:${account}`, secondSteps.accepts(account, code));
          waiting.delete(id);
          yield* clearCookie(WAITING_COOKIE, COOKIE);
          return yield* open(person, market, admission);
        }),
        leave: Effect.fn('FrontDoor.leave')(function* (session) {
          yield* sessions.close(session.id);
          yield* clearCookie(SESSION_COOKIE, COOKIE);
        }),
      });
    }),
  );
}

/** How long somebody who just proved it's them doesn't have to again. */
export const confirmedFromNow = Effect.map(
  Clock.currentTimeMillis,
  (now) => now + Duration.toMillis(CONFIRMED_FOR),
);

/** The same id is somebody else in another market. */
const accountOf = ({ id }: Person, market: string | undefined) =>
  `${market ?? ''}/${id}`;

/** An account that several people share is another one in each session. */
export const accountIn = ({ id, person, signedInAt }: OpenSession) =>
  person.isShared
    ? `${accountOf(person, signedInAt)}/${id}`
    : accountOf(person, signedInAt);

/** Never which part of it was wrong. */
export const noMatch = () => new Invalid({ message: "That doesn't match" });

const hashOf = (id: string) =>
  createHash('sha256').update(id).digest('base64url');
