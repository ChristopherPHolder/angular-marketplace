import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type {
  Delivery,
  NotificationSource,
} from '@marketplace/core/notifications/contract';
import { NotFound } from '@marketplace/core/sources/util';
import { DemoConnection, rightNow } from '@marketplace/sources/demo/connection';

export interface DemoDelivery extends Delivery {
  readonly at: string;
}

export interface DemoNotificationsSource extends NotificationSource {
  /** What would have been sent, the newest first. */
  readonly sent: readonly DemoDelivery[];
}

const MOST = 200;

/** Writes down what it would send. Nothing ever leaves the demo. */
export function createDemoNotificationsSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DemoNotificationsSource {
  const demo = connection.market(market);
  let sent: readonly DemoDelivery[] = [];
  return {
    channels: ['email', 'text-message', 'push'],
    get sent() {
      return sent;
    },
    deliver: Effect.fnUntraced(function* (delivery) {
      const at = yield* rightNow;
      const { to, by, message } = delivery;
      if (demo.nameOf('user', to) === to)
        return yield* new NotFound({ message: `There is nobody called ${to}` });
      // The same message can come twice, and nobody wants to read it twice.
      if (
        sent.some(
          (one) =>
            one.message.id === message.id && one.by === by && one.to === to,
        )
      )
        return;
      sent = [{ ...delivery, at }, ...sent].slice(0, MOST);
    }),
  };
}
