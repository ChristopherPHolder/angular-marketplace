import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { IdentityProviderAccount } from './identity-provider-account';
import { IdentityProviderInMemory } from './identity-provider-in-memory';

/** Keeps accounts and passwords, and says who somebody is. */
export type IdentityProviderConnection =
  ProviderConnection<IdentityProviderAccount>;

/** Reaches the identity provider. Once per server is enough. */
export function createIdentityProviderConnection(
  options?: ProviderOptions,
): IdentityProviderConnection {
  return connectProvider(
    IdentityProviderAccount,
    IdentityProviderInMemory,
    options,
  );
}
