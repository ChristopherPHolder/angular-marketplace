import { randomBytes } from 'node:crypto';
import { CookieSerializeOptions } from '@fastify/cookie';
import { FastifyReply, FastifyRequest } from 'fastify';
import { SessionUser } from '@marketplace/core/session/util';
import { HttpError, RateLimiter } from '@marketplace/server/http';
import {
  SESSION_COOKIE,
  OpenSession,
  Person,
  SessionStore,
  Stay,
  visitorOf,
} from '@marketplace/server/session';
import { SecondSteps } from './second-steps';

const MINUTE = 60 * 1000;
const CONFIRMED_FOR = 10 * MINUTE;
const TIME_FOR_THE_CODE = 5 * MINUTE;

/** Which half-finished sign-in belongs to this browser. */
const WAITING_COOKIE = 'signing-in';

const COOKIE: CookieSerializeOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: 'auto',
  path: '/',
};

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

/** Everybody comes in here, however they proved who they are. */
export class FrontDoor {
  private readonly waiting = new Map<string, Waiting>();
  /** By account, address or whatever else somebody guesses for. */
  readonly guesses = new RateLimiter(5, 5 * MINUTE);
  readonly perAddress = new RateLimiter(30, 5 * MINUTE);

  constructor(
    readonly sessions: SessionStore,
    readonly secondSteps: SecondSteps,
    private readonly onEnd: (sessionId: string) => void,
  ) {}

  /** A session, or the question for the code when they asked us to protect them. */
  admit(
    request: FastifyRequest,
    reply: FastifyReply,
    person: Person,
    market: string | undefined,
    admission: Admission = {},
  ): Admitted {
    const isProtected = this.secondSteps.stateOf(
      accountOf(person, market),
    ).isOn;
    if (person.isShared || !isProtected) {
      return this.open(request, reply, person, market, admission);
    }
    this.forgetOld();
    const id = randomBytes(32).toString('base64url');
    const until = Date.now() + TIME_FOR_THE_CODE;
    this.waiting.set(id, { person, market, admission, until });
    reply.setCookie(WAITING_COOKIE, id, {
      ...COOKIE,
      maxAge: TIME_FOR_THE_CODE / 1000,
    });
    reply.code(202);
    return { needs: 'code' };
  }

  /** The second half, only in the browser that did the first. */
  finish(request: FastifyRequest, reply: FastifyReply, code: string): Admitted {
    this.forgetOld();
    const id = request.cookies[WAITING_COOKIE] ?? '';
    const waiting = this.waiting.get(id);
    if (!waiting) throw new HttpError(410, 'Start again with your password');
    const { person, market, admission } = waiting;
    const account = accountOf(person, market);
    this.guard(`code:${account}`, () =>
      this.secondSteps.accepts(account, code),
    );
    this.waiting.delete(id);
    reply.clearCookie(WAITING_COOKIE, COOKIE);
    return this.open(request, reply, person, market, admission);
  }

  /** Always a new session, which takes the place of the one this browser had. */
  open(
    request: FastifyRequest,
    reply: FastifyReply,
    person: Person,
    market: string | undefined,
    { confirmedUntil = 0, stay }: Admission = {},
  ): SessionUser {
    const { session: before } = request.visitor;
    if (before) this.end(before);
    const session = this.sessions.open(
      person,
      market,
      request.headers['user-agent'],
      stay,
    );
    session.confirmedUntil = confirmedUntil;
    reply.setCookie(SESSION_COOKIE, session.token, {
      ...COOKIE,
      // Without an age, a cookie is gone when the browser closes.
      ...(stay !== 'while-open' && {
        maxAge: (stay ?? this.sessions.length) / 1000,
      }),
    });
    reply.code(201);
    return visitorOf(session).user;
  }

  end(session: OpenSession): void {
    this.sessions.close(session.id);
    this.onEnd(session.id);
  }

  leave(reply: FastifyReply, session: OpenSession): void {
    this.end(session);
    reply.clearCookie(SESSION_COOKIE, COOKIE);
  }

  /** Lets somebody guess a few times. Throws when it's wrong, or too often. */
  guard(what: string, isRight: () => boolean): void {
    if (this.guesses.isBlocked(what)) throw tooMany();
    if (isRight()) return this.guesses.clear(what);
    this.guesses.count(what);
    throw new HttpError(422, "That doesn't match");
  }

  private forgetOld(): void {
    for (const [id, { until }] of this.waiting) {
      if (until <= Date.now()) this.waiting.delete(id);
    }
  }
}

/** How long somebody who just proved it's them doesn't have to again. */
export const confirmedFromNow = () => Date.now() + CONFIRMED_FOR;

/** The same id is somebody else in another market. */
const accountOf = ({ id }: Person, market: string | undefined) =>
  `${market ?? ''}/${id}`;

/** An account that several people share is another one in each session. */
export const accountIn = ({ id, person, signedInAt }: OpenSession) =>
  person.isShared
    ? `${accountOf(person, signedInAt)}/${id}`
    : accountOf(person, signedInAt);

export const tooMany = () =>
  new HttpError(429, 'Too many attempts. Try again later');
