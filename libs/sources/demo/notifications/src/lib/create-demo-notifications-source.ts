import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type {
  Delivery,
  NotificationSource,
} from '@marketplace/core/notifications/contract';
import type { DemoConnection } from '@marketplace/sources/demo/connection';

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
    async deliver(delivery) {
      const { to, by, message } = delivery;
      if (demo.nameOf('user', to) === to)
        throw new ApiError(404, `There is nobody called ${to}`);
      // The same message can come twice, and nobody wants to read it twice.
      if (
        sent.some(
          (one) =>
            one.message.id === message.id && one.by === by && one.to === to,
        )
      )
        return;
      sent = [{ ...delivery, at: demo.at(0) }, ...sent].slice(0, MOST);
    },
  };
}
