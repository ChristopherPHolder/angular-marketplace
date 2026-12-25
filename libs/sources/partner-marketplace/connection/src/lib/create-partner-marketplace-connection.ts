import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { PartnerMarketplaceAccount } from './partner-marketplace-account';
import { PartnerMarketplaceInMemory } from './partner-marketplace-in-memory';

/** Another marketplace that shares its listings, sellers and offers with ours. */
export type PartnerMarketplaceConnection =
  ProviderConnection<PartnerMarketplaceAccount>;

/** Reaches the partner marketplace. Once per server is enough. */
export function createPartnerMarketplaceConnection(
  options?: ProviderOptions,
): PartnerMarketplaceConnection {
  return connectProvider(
    PartnerMarketplaceAccount,
    PartnerMarketplaceInMemory,
    options,
  );
}
