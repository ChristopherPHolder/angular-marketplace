import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { DealerFeedAccount } from './dealer-feed-account';
import { DealerFeedInMemory } from './dealer-feed-in-memory';

/** The stock of dealers, as the file their own system writes every night. */
export type DealerFeedConnection = ProviderConnection<DealerFeedAccount>;

/** Reaches the dealer feed. Once per server is enough. */
export function createDealerFeedConnection(
  options?: ProviderOptions,
): DealerFeedConnection {
  return connectProvider(DealerFeedAccount, DealerFeedInMemory, options);
}
