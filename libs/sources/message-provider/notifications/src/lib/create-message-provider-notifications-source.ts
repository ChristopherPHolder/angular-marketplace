import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { NotificationSource } from '@marketplace/core/notifications/contract';
import type { MessageProviderConnection } from '@marketplace/sources/message-provider/connection';
import { toOutgoingMessage } from './to-outgoing-message';

/** Brings notifications to people by email, text message and push. */
export function createMessageProviderNotificationsSource(
  market: MarketConfiguration,
  connection: MessageProviderConnection,
): NotificationSource {
  const account = connection.account(market);
  return {
    channels: ['email', 'text-message', 'push'],
    deliver(delivery) {
      const { to, by, message } = delivery;
      // The same message can come twice, and nobody wants to read it twice.
      return Effect.asVoid(
        account.deliver(
          toOutgoingMessage(delivery, market),
          `${message.id}/${by}/${to}`,
        ),
      );
    },
  };
}
