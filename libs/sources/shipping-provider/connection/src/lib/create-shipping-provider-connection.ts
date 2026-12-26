import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { ShippingProviderAccount } from './shipping-provider-account';
import { ShippingProviderInMemory } from './shipping-provider-in-memory';

/** Brings parcels and freight to buyers, and says what that costs. */
export type ShippingProviderConnection =
  ProviderConnection<ShippingProviderAccount>;

/** Reaches the shipping provider. Once per server is enough. */
export function createShippingProviderConnection(
  options?: ProviderOptions,
): ShippingProviderConnection {
  return connectProvider(
    ShippingProviderAccount,
    ShippingProviderInMemory,
    options,
  );
}
