import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { SearchEngineAccount } from './search-engine-account';
import { SearchEngineInMemory } from './search-engine-in-memory';

/** A search index somebody else runs. Every market has one of its own there. */
export type SearchEngineConnection = ProviderConnection<SearchEngineAccount>;

/** Reaches the search engine. Once per server is enough. */
export function createSearchEngineConnection(
  options?: ProviderOptions,
): SearchEngineConnection {
  return connectProvider(SearchEngineAccount, SearchEngineInMemory, options);
}
