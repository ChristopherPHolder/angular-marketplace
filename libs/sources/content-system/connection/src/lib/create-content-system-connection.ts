import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { ContentSystemAccount } from './content-system-account';
import { ContentSystemInMemory } from './content-system-in-memory';

/** Where editors write guides, put collections together and translate the app. */
export type ContentSystemConnection = ProviderConnection<ContentSystemAccount>;

/** Reaches the content system. Once per server is enough. */
export function createContentSystemConnection(
  options?: ProviderOptions,
): ContentSystemConnection {
  return connectProvider(ContentSystemAccount, ContentSystemInMemory, options);
}
