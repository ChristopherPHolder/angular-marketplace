import { createHash, randomBytes } from 'node:crypto';
import { Records } from '@marketplace/toolkit/storage';
import { Device, readDevice } from './device';
import { Person } from './person';

/**
 * How long somebody asked to stay: until the browser closes, or so many
 * milliseconds.
 */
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
  lastSeenAt: number;
  /** Until then, sensitive changes don't ask for the password again. */
  confirmedUntil: number;
}

export const SESSION_LENGTH = 12 * 60 * 60 * 1000;

/** What outlives a restart. "It's still me" doesn't: they're asked again. */
export type SavedSession = Omit<OpenSession, 'confirmedUntil'>;

export interface SessionStoreOptions {
  readonly saved?: Records<SavedSession>;
  /** How long one lasts, however much it is used. */
  readonly length?: number;
  /** How long one may lie unused. */
  readonly idle?: number;
}

/** How stale `lastSeenAt` may be in `saved`, so not every request writes. */
const NOTE_EVERY = 60 * 1000;

/**
 * Who is signed in. The browser holds a token; we only keep its hash, so
 * whoever reads what we keep can't use it.
 */
export class SessionStore {
  private readonly sessions = new Map<string, OpenSession>();
  private readonly noted = new Map<string, number>();
  readonly length: number;

  constructor(
    private readonly now: () => number = Date.now,
    private readonly options: SessionStoreOptions = {},
  ) {
    this.length = options.length ?? SESSION_LENGTH;
    for (const [id, session] of options.saved?.entries() ?? []) {
      this.sessions.set(id, { ...session, confirmedUntil: 0 });
    }
    this.closeOld();
  }

  /** Always a new id, so nobody can hand somebody else a session they know. */
  open(
    person: Person,
    signedInAt: string | undefined,
    userAgent?: string,
    stay?: Stay,
  ): OpenSession & { readonly token: string } {
    this.closeOld();
    const now = this.now();
    const token = randomBytes(32).toString('base64url');
    const session: OpenSession = {
      id: hashOf(token),
      person,
      signedInAt,
      until: now + (typeof stay === 'number' ? stay : this.length),
      stay,
      device: {
        ...readDevice(userAgent),
        id: randomBytes(9).toString('base64url'),
        openedAt: now,
      },
      lastSeenAt: now,
      confirmedUntil: 0,
    };
    this.sessions.set(session.id, session);
    this.note(session);
    return Object.assign(session, { token });
  }

  /** @param token what the browser holds */
  find(token: string | undefined): OpenSession | undefined {
    const session = token ? this.sessions.get(hashOf(token)) : undefined;
    if (!session || this.isOver(session)) return undefined;
    session.lastSeenAt = this.now();
    if (this.now() - (this.noted.get(session.id) ?? 0) >= NOTE_EVERY) {
      this.note(session);
    }
    return session;
  }

  /** Everywhere the same person is signed in, the latest first. */
  ofTheSamePerson(session: OpenSession): readonly OpenSession[] {
    this.closeOld();
    const { person, signedInAt } = session;
    // The others are somebody else who tries the same account.
    if (person.isShared) return [session];
    return [...this.sessions.values()]
      .filter(
        (one) => one.person.id === person.id && one.signedInAt === signedInAt,
      )
      .sort((one, other) => other.lastSeenAt - one.lastSeenAt);
  }

  /** @param market whose accounts said who they are: the same id is somebody else in another */
  whereWorkingFor(
    personId: string,
    sellerId: string,
    market: string,
  ): readonly OpenSession[] {
    return [...this.sessions.values()].filter(
      ({ person, signedInAt }) =>
        person.id === personId &&
        person.sellerId === sellerId &&
        (signedInAt ?? market) === market,
    );
  }

  close(id: string): void {
    this.sessions.delete(id);
    this.noted.delete(id);
    this.options.saved?.delete(id);
  }

  private closeOld(): void {
    for (const session of this.sessions.values()) {
      if (this.isOver(session)) this.close(session.id);
    }
  }

  private isOver({ until, lastSeenAt }: OpenSession): boolean {
    const { idle = Infinity } = this.options;
    return until <= this.now() || lastSeenAt + idle <= this.now();
  }

  private note(session: OpenSession & { token?: string }): void {
    const { confirmedUntil: _, token: __, ...kept } = session;
    this.options.saved?.set(session.id, kept);
    this.noted.set(session.id, this.now());
  }
}

const hashOf = (token: string) =>
  createHash('sha256').update(token).digest('base64url');
