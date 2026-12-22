import { randomBytes } from 'node:crypto';
import { AuthenticatedPerson } from '@marketplace/core/authentication/contract';

export interface OpenSession {
  readonly id: string;
  readonly person: AuthenticatedPerson;
  /** The market whose accounts said who this is. */
  readonly signedInAt: string | undefined;
  readonly until: number;
  /** Until then, sensitive changes don't ask for the password again. */
  confirmedUntil: number;
}

export const SESSION_LENGTH = 12 * 60 * 60 * 1000;

/** Who is signed in. In memory: restarting the server signs everybody out. */
export class SessionStore {
  private readonly sessions = new Map<string, OpenSession>();

  constructor(private readonly now: () => number = Date.now) {}

  /** Always a new id, so nobody can hand somebody else a session they know. */
  open(person: AuthenticatedPerson, signedInAt?: string): OpenSession {
    this.closeOld();
    const session: OpenSession = {
      id: randomBytes(32).toString('base64url'),
      person,
      signedInAt,
      until: this.now() + SESSION_LENGTH,
      confirmedUntil: 0,
    };
    this.sessions.set(session.id, session);
    return session;
  }

  find(id: string | undefined): OpenSession | undefined {
    const session = id ? this.sessions.get(id) : undefined;
    return session && session.until > this.now() ? session : undefined;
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
