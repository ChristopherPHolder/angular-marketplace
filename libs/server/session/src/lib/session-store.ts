import { randomBytes } from 'node:crypto';
import { Device, readDevice } from './device';
import { Person } from './person';

export interface OpenSession {
  readonly id: string;
  readonly person: Person;
  /** The market whose accounts said who this is. */
  readonly signedInAt: string | undefined;
  readonly until: number;
  /** What it runs on. Its own id stays a secret, so this one has another. */
  readonly device: Device & { readonly id: string; readonly openedAt: number };
  lastSeenAt: number;
  /** Until then, sensitive changes don't ask for the password again. */
  confirmedUntil: number;
}

export const SESSION_LENGTH = 12 * 60 * 60 * 1000;

/** Who is signed in. In memory: restarting the server signs everybody out. */
export class SessionStore {
  private readonly sessions = new Map<string, OpenSession>();

  constructor(private readonly now: () => number = Date.now) {}

  /** Always a new id, so nobody can hand somebody else a session they know. */
  open(
    person: Person,
    signedInAt: string | undefined,
    userAgent?: string,
  ): OpenSession {
    this.closeOld();
    const now = this.now();
    const session: OpenSession = {
      id: randomBytes(32).toString('base64url'),
      person,
      signedInAt,
      until: now + SESSION_LENGTH,
      device: {
        ...readDevice(userAgent),
        id: randomBytes(9).toString('base64url'),
        openedAt: now,
      },
      lastSeenAt: now,
      confirmedUntil: 0,
    };
    this.sessions.set(session.id, session);
    return session;
  }

  find(id: string | undefined): OpenSession | undefined {
    const session = id ? this.sessions.get(id) : undefined;
    if (!session || session.until <= this.now()) return undefined;
    session.lastSeenAt = this.now();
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
  }

  private closeOld(): void {
    for (const { id, until } of this.sessions.values()) {
      if (until <= this.now()) this.close(id);
    }
  }
}
