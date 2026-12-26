import { Effect } from 'effect';
import type {
  AuthenticatedPerson,
  AuthenticationSource,
} from '@marketplace/core/authentication/contract';
import type { Credentials } from '@marketplace/core/authentication/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { SourceError } from '@marketplace/core/sources/util';
import {
  IdentityProviderConnection,
  fromOwnId,
  readClaims,
  toOwnId,
} from '@marketplace/sources/identity-provider/connection';

/** Somebody they vouch for, with what they may do here. */
export interface IdentityProviderPerson extends AuthenticatedPerson {
  readonly permissions: readonly string[];
  /** The company they act for. */
  readonly organization?: string;
  readonly sellerId?: string;
}

export interface IdentityProviderAuthenticationSource
  extends AuthenticationSource {
  signIn(
    credentials: Credentials,
  ): Effect.Effect<IdentityProviderPerson | undefined, SourceError>;
}

/** Signs people in with the account they have at the identity provider. */
export function createIdentityProviderAuthenticationSource(
  market: MarketConfiguration,
  connection: IdentityProviderConnection,
): IdentityProviderAuthenticationSource {
  const account = connection.account(market);
  return {
    signIn: Effect.fnUntraced(function* ({ email, password }) {
      const tokens = yield* account.signIn(
        email.trim().toLowerCase(),
        password,
      );
      if (!tokens) return undefined;
      const {
        sub,
        external_id,
        name,
        permissions = [],
        org_name,
        seller_id,
      } = readClaims(tokens.id_token);
      return {
        // Orders and messages in other systems belong to the id they know somebody by.
        id: external_id ?? fromOwnId(sub),
        name,
        permissions,
        ...(tokens.refresh_token && { secret: tokens.refresh_token }),
        ...(org_name && { organization: org_name }),
        ...(seller_id && { sellerId: seller_id }),
      };
    }),
    // Without "offline_access" there is no second session we would have to end.
    confirm: (personId, password) =>
      Effect.map(
        account.signIn(toOwnId(personId), password, 'openid'),
        Boolean,
      ),
    signOut: ({ secret }) => (secret ? account.revoke(secret) : Effect.void),
  };
}
