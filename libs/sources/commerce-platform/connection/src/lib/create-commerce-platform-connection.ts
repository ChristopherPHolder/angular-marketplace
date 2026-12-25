import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { CommercePlatformAccount } from './commerce-platform-account';
import { CommercePlatformInMemory } from './commerce-platform-in-memory';

/** The shop system a client already sells with. */
export type CommercePlatformConnection =
  ProviderConnection<CommercePlatformAccount>;

/** Reaches the shop system. Once per server is enough. */
export function createCommercePlatformConnection(
  options?: ProviderOptions,
): CommercePlatformConnection {
  return connectProvider(
    CommercePlatformAccount,
    CommercePlatformInMemory,
    options,
  );
}
