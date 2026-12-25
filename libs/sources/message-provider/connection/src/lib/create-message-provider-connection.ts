import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { MessageProviderAccount } from './message-provider-account';
import { MessageProviderInMemory } from './message-provider-in-memory';

/** Whoever sends our emails, text messages and pushes. Every market has an account there. */
export type MessageProviderConnection =
  ProviderConnection<MessageProviderAccount>;

/** Reaches the message provider. Once per server is enough. */
export function createMessageProviderConnection(
  options?: ProviderOptions,
): MessageProviderConnection {
  return connectProvider(
    MessageProviderAccount,
    MessageProviderInMemory,
    options,
  );
}
