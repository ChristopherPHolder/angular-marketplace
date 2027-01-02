import { Clock, Context, Effect } from 'effect';
import type { SessionUser } from '@marketplace/core/session/util';
import { Forbidden, NotSignedIn, noAccess } from '@marketplace/server/http';
import { toSessionUser } from './person';
import type { OpenSession } from './sessions';

export const SESSION_COOKIE = 'session';

/** Whoever sent a request, or in whose name something happens. */
export interface Visitor {
  readonly session?: OpenSession;
  readonly user?: SessionUser;
  readonly sellerId?: string;
}

export type SignedIn = Visitor & Required<Pick<Visitor, 'session' | 'user'>>;

/** Who sent the request that is being answered. Every endpoint can ask. */
export class CurrentVisitor extends Context.Service<CurrentVisitor, Visitor>()(
  'marketplace/server/session/CurrentVisitor',
) {}

/**
 * Somebody in whose name this server asks itself something, such as for the
 * agent that works for them. Nothing that comes in over the network sets it, so
 * what it is set for needs no token against forgery.
 */
export const InNameOf = Context.Reference<Visitor | undefined>(
  'marketplace/server/session/InNameOf',
  { defaultValue: () => undefined },
);

export function visitorOf(session: OpenSession): SignedIn {
  const { person } = session;
  return { session, user: toSessionUser(person), sellerId: person.sellerId };
}

/** For whoever has a visitor already. Endpoints ask with `signedIn`. */
export const asSignedIn = (
  visitor: Visitor,
): Effect.Effect<SignedIn, NotSignedIn> =>
  isSignedIn(visitor)
    ? Effect.succeed(visitor)
    : new NotSignedIn({ message: 'Sign in first' });

const isSignedIn = (visitor: Visitor): visitor is SignedIn =>
  Boolean(visitor.session && visitor.user);

/** Somebody without a session is somebody else after they signed in. */
export const signedIn = Effect.flatMap(CurrentVisitor, asSignedIn);

/** Before something sensitive: they said a moment ago that it's still them. */
export const confirmed = Effect.gen(function* () {
  const visitor = yield* signedIn;
  if (visitor.session.confirmedUntil <= (yield* Clock.currentTimeMillis)) {
    return yield* new Forbidden({ message: "Confirm that it's you first" });
  }
  return visitor;
});

export function can({ user }: Visitor, permission: string): boolean {
  return user?.permissions.includes(permission) ?? false;
}

/** Fails unless they may do at least one of these. */
export const allowedTo = Effect.fnUntraced(function* (
  ...permissions: readonly string[]
) {
  const visitor = yield* signedIn;
  if (!permissions.some((one) => can(visitor, one))) return yield* noAccess();
  return visitor;
});
