import {
  Delivery,
  NotificationMessage,
  NotificationSource,
} from '@marketplace/core/notifications/contract';

/** Delivers nothing, and keeps what it was asked to. */
export class NotificationSourceFake implements NotificationSource {
  /** Delivering to this person fails. */
  static readonly UNREACHABLE = 'nobody';

  readonly channels = ['email', 'push'] as const;
  readonly delivered: Delivery[] = [];

  async deliver(delivery: Delivery): Promise<void> {
    if (delivery.to === NotificationSourceFake.UNREACHABLE) {
      throw new Error(`Can't reach ${delivery.to}`);
    }
    this.delivered.push(delivery);
  }
}

let lastId = 0;

/** A message from the backend. Each has its own id, unless you give one. */
export function createNotificationMessage(
  message: Partial<NotificationMessage> = {},
): NotificationMessage {
  return {
    id: `message-${++lastId}`,
    topic: 'offer.accepted',
    text: 'Your offer was accepted',
    ...message,
  };
}
