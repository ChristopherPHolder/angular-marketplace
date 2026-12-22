import { Request } from 'express';
import { SessionUser } from '@marketplace/core/session/util';
import { readCookie } from '../http/cookies';
import { HttpError } from '../http/http-error';
import { Membership, membershipIn, toSessionUser } from './roles';
import { OpenSession, SessionStore } from './session-store';

export const SESSION_COOKIE = 'session';

/** Whoever sent a request, in the market it is about. */
export interface Visitor {
  readonly session?: OpenSession;
  readonly user?: SessionUser;
  readonly sellerId?: string;
}

/** Works out who somebody is, from their cookie and nothing else they say. */
export class Visitors {
  constructor(
    private readonly sessions: SessionStore,
    private readonly memberships: Readonly<Record<string, Membership>>,
  ) {}

  read(request: Request, market: string | undefined): Visitor {
    const session = this.sessions.find(readCookie(request, SESSION_COOKIE));
    return session ? this.of(session, market) : {};
  }

  of(session: OpenSession, market: string | undefined): SignedIn {
    const membership = membershipIn(
      this.memberships,
      session.person.id,
      market,
    );
    return {
      session,
      user: toSessionUser(session.person, membership),
      sellerId: membership.sellerId,
    };
  }
}

export type SignedIn = Visitor & Required<Pick<Visitor, 'session' | 'user'>>;

export function requireSignedIn(visitor: Visitor): SignedIn {
  const { session, user } = visitor;
  if (!session || !user) throw new HttpError(401, 'Sign in first');
  return { ...visitor, session, user };
}

export function can({ user }: Visitor, permission: string): boolean {
  return user?.permissions.includes(permission) ?? false;
}

export function requirePermission(visitor: Visitor, permission: string): void {
  requireSignedIn(visitor);
  if (!can(visitor, permission)) {
    throw new HttpError(403, "You don't have access to this");
  }
}
