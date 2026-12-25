import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { SupportToolAccount } from './support-tool-account';
import { SupportToolInMemory } from './support-tool-in-memory';

/** Where support answers: tickets, and the threads that belong to them. */
export type SupportToolConnection = ProviderConnection<SupportToolAccount>;

/** Reaches the support tool. Once per server is enough. */
export function createSupportToolConnection(
  options?: ProviderOptions,
): SupportToolConnection {
  return connectProvider(SupportToolAccount, SupportToolInMemory, options);
}
