import { createHash, randomBytes } from 'node:crypto';
import { Clock, Context, Duration, Effect, Layer, Scope } from 'effect';
import { KeptData } from '@marketplace/server/storage';
import { Device, readDevice } from './device';
import { Person } from './person';

/** How long somebody asked to stay: until the browser closes, or so many milliseconds. */
export type Stay = 'while-open' | number;

export interface OpenSession {
  readonly id: string;
  readonly person: Person;
  /** The market whose accounts said who this is. */
  readonly signedInAt: string | undefined;
  readonly until: number;
  /** Missing when nobody was asked. */
  readonly stay?: Stay;
  /** What it runs on. Its own id stays a secret, so this one has another. */
  readonly device: Device & { readonly id: string; readonly openedAt: number };
  readonly lastSeenAt: number;
  /** Until then, sensitive changes don't ask for the password again. */
  readonly confirmedUntil: number;
}

/**
 * What is kept. "It's still me" as well: the next request may reach a server
 * that has only just begun. Ones from before that don't say it.
 */
export type SavedSession = Omit<OpenSession, 'confirmedUntil'> &
  Partial<Pick<OpenSession, 'confirmedUntil'>>;

export interface SessionLimits {
  /** How long one lasts, however much it is used. */
  readonly length?: Duration.Input;
  /** How long one may lie unused. */
  readonly idle?: Duration.Input;
}

export const SESSION_LENGTH = Duration.hours(12);

/** How stale `lastSeenAt` may be on disk, so not every request writes. */
const NOTE_EVERY = Duration.toMillis('1 minute');

/**
 * Who is signed in. The browser holds a token; we only keep its hash, so
 * whoever reads what we keep can't use it.
 */
export class Sessions extends Context.Service<
  Sessions,
  {
    readonly length: Duration.Duration;
    /** Always a new id, so nobody can hand somebody else a session they know. */
    readonly open: (
      person: Person,
      signedInAt: string | undefined,
      userAgent?: string,
      stay?: Stay,
    ) => Effect.Effect<{
      readonly session: OpenSession;
      /** What the browser holds. */
      readonly token: string;
    }>;
    readonly find: (
      token: string | undefined,
    ) => Effect.Effect<OpenSession | undefined>;
    /** They said a moment ago that it's still them. */
    readonly confirm: (
      session: OpenSession,
      until: number,
    ) => Effect.Effect<OpenSession>;
    /** Everywhere the same person is signed in, the latest first. */
    readonly ofTheSamePerson: (
      session: OpenSession,
    ) => Effect.Effect<readonly OpenSession[]>;
    /** @param market whose accounts said who they are: the same id is somebody else in another */
    readonly whereWorkingFor: (
      personId: string,
      sellerId: string,
      market: string,
    ) => Effect.Effect<readonly OpenSession[]>;
    readonly close: (id: string) => Effect.Effect<void>;
    /**
     * Hears about every one that is closed, at once: whoever keeps something
     * open for a session closes it too. Until the scope closes.
     */
    readonly whenClosed: (
      hear: (id: string) => Effect.Effect<void>,
    ) => Effect.Effect<void, never, Scope.Scope>;
  }
>()('marketplace/server/session/Sessions') {
  static readonly layer = ({
    length: lasts = SESSION_LENGTH,
    idle: idles = Duration.infinity,
  }: SessionLimits = {}) =>
    Layer.effect(
      Sessions,
      Effect.gen(function* () {
        const length = Duration.fromInputUnsafe(lasts);
        const idle = Duration.toMillis(idles);
        const saved = (yield* KeptData).records<SavedSession>('sessions');
        const sessions = new Map<string, OpenSession>();
        const noted = new Map<string, number>();
        const listeners = new Set<(id: string) => Effect.Effect<void>>();

        const isOver = ({ until, lastSeenAt }: OpenSession, now: number) =>
          until <= now || lastSeenAt + idle <= now;
        const forget = (id: string) => {
          sessions.delete(id);
          noted.delete(id);
          saved.delete(id);
        };
        const forgetOld = (now: number) => {
          for (const session of sessions.values()) {
            if (isOver(session, now)) forget(session.id);
          }
        };
        const keep = (session: OpenSession, now: number): OpenSession => {
          sessions.set(session.id, session);
          if (now - (noted.get(session.id) ?? -Infinity) >= NOTE_EVERY) {
            saved.set(session.id, session);
            noted.set(session.id, now);
          }
          return session;
        };

        yield* Effect.map(Clock.currentTimeMillis, (now) => {
          for (const [id, session] of saved.entries()) {
            sessions.set(id, { confirmedUntil: 0, ...session });
            // Or a server that begins with every request would write with each.
            noted.set(id, session.lastSeenAt);
          }
          forgetOld(now);
        });

        const open = Effect.fn('Sessions.open')(function* (
          person: Person,
          signedInAt: string | undefined,
          userAgent?: string,
          stay?: Stay,
        ) {
          const now = yield* Clock.currentTimeMillis;
          forgetOld(now);
          const token = randomBytes(32).toString('base64url');
          const session = keep(
            {
              id: hashOf(token),
              person,
              signedInAt,
              until:
                now +
                (typeof stay === 'number' ? stay : Duration.toMillis(length)),
              ...(stay && { stay }),
              device: {
                ...readDevice(userAgent),
                id: randomBytes(9).toString('base64url'),
                openedAt: now,
              },
              lastSeenAt: now,
              confirmedUntil: 0,
            },
            now,
          );
          return { session, token };
        });

        const find = Effect.fnUntraced(function* (token: string | undefined) {
          const session = token ? sessions.get(hashOf(token)) : undefined;
          const now = yield* Clock.currentTimeMillis;
          if (!session || isOver(session, now)) return undefined;
          return keep({ ...session, lastSeenAt: now }, now);
        });

        const confirm = (session: OpenSession, until: number) =>
          Effect.sync(() => {
            const confirmed = { ...session, confirmedUntil: until };
            // Somebody may have closed it in the meantime.
            if (sessions.has(session.id)) {
              sessions.set(session.id, confirmed);
              saved.set(session.id, confirmed);
            }
            return confirmed;
          });

        const ofTheSamePerson = Effect.fn('Sessions.ofTheSamePerson')(
          function* (session: OpenSession) {
            forgetOld(yield* Clock.currentTimeMillis);
            const { person, signedInAt } = session;
            // The others are somebody else who tries the same account.
            if (person.isShared) return [session];
            return [...sessions.values()]
              .filter(
                (one) =>
                  one.person.id === person.id && one.signedInAt === signedInAt,
              )
              .sort((one, other) => other.lastSeenAt - one.lastSeenAt);
          },
        );

        return Sessions.of({
          length,
          open,
          find,
          confirm,
          ofTheSamePerson,
          whereWorkingFor: (personId, sellerId, market) =>
            Effect.sync(() =>
              [...sessions.values()].filter(
                ({ person, signedInAt }) =>
                  person.id === personId &&
                  person.sellerId === sellerId &&
                  (signedInAt ?? market) === market,
              ),
            ),
          close: Effect.fn('Sessions.close')(function* (id) {
            forget(id);
            for (const hear of listeners) yield* hear(id);
          }),
          whenClosed: (hear) =>
            Effect.acquireRelease(
              Effect.sync(() => void listeners.add(hear)),
              () => Effect.sync(() => listeners.delete(hear)),
            ),
        });
      }),
    );
}

const hashOf = (token: string) =>
  createHash('sha256').update(token).digest('base64url');
