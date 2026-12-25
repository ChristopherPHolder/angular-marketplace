import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { MediaHostAccount } from './media-host-account';
import { MediaHostInMemory } from './media-host-in-memory';

/** Stores what people upload, and shows it in every size. */
export type MediaHostConnection = ProviderConnection<MediaHostAccount>;

/** Reaches the media host. Once per server is enough. */
export function createMediaHostConnection(
  options?: ProviderOptions,
): MediaHostConnection {
  return connectProvider(MediaHostAccount, MediaHostInMemory, options);
}
