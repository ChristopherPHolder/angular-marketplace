import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { FinanceProviderAccount } from './finance-provider-account';
import { FinanceProviderInMemory } from './finance-provider-in-memory';

/** Offers loans and insurance to buyers, and advances to sellers. */
export type FinanceProviderConnection =
  ProviderConnection<FinanceProviderAccount>;

/** Reaches the finance provider. Once per server is enough. */
export function createFinanceProviderConnection(
  options?: ProviderOptions,
): FinanceProviderConnection {
  return connectProvider(
    FinanceProviderAccount,
    FinanceProviderInMemory,
    options,
  );
}
