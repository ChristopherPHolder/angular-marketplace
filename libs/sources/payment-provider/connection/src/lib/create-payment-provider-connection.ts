import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { PaymentProviderAccount } from './payment-provider-account';
import { PaymentProviderInMemory } from './payment-provider-in-memory';

/** Takes the money of buyers and passes it on to sellers. */
export type PaymentProviderConnection =
  ProviderConnection<PaymentProviderAccount>;

/** Reaches the payment provider. Once per server is enough. */
export function createPaymentProviderConnection(
  options?: ProviderOptions,
): PaymentProviderConnection {
  return connectProvider(
    PaymentProviderAccount,
    PaymentProviderInMemory,
    options,
  );
}
