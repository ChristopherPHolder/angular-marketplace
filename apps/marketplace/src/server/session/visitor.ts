import { FastifyRequest, onRequestAsyncHookHandler } from 'fastify';
import { SessionUser } from '@marketplace/core/session/util';
import { HttpError } from '../http/http-error';
import { toSessionUser } from './person';
import { OpenSession, SessionStore } from './session-store';

export const SESSION_COOKIE = 'session';

/** Whoever sent a request. */
export interface Visitor {
  readonly session?: OpenSession;
  readonly user?: SessionUser;
  readonly sellerId?: string;
}

export type SignedIn = Visitor & Required<Pick<Visitor, 'session' | 'user'>>;

declare module 'fastify' {
  interface FastifyRequest {
    visitor: Visitor;
  }
}

/** Who somebody is, from their cookie and nothing else they say. */
export function readVisitor(
  sessions: SessionStore,
  request: FastifyRequest,
): Visitor {
  const session = sessions.find(request.cookies[SESSION_COOKIE]);
  return session ? visitorOf(session) : {};
}

export function visitorOf(session: OpenSession): SignedIn {
  const { person } = session;
  return { session, user: toSessionUser(person), sellerId: person.sellerId };
}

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

/** For routes: `{ onRequest: signedInOnly }`, before anybody reads the body. */
export const signedInOnly: onRequestAsyncHookHandler = async ({ visitor }) => {
  requireSignedIn(visitor);
};
