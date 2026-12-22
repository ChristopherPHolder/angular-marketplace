import { NewNotification } from '@marketplace/core/notifications/util';

/** The topic our backend sends notifications under, over the live connection. */
export const NOTIFICATION_TOPIC = 'notification';

/** A notification on its way from the backend to a person. */
export interface NotificationMessage extends NewNotification {
  /** The same message can arrive twice, for example after reconnecting. */
  readonly id: string;
}

export interface Delivery {
  /** The person's id. Whoever delivers it knows how to reach them. */
  readonly to: string;
  readonly by: 'email' | 'text-message' | 'push';
  readonly message: NotificationMessage;
}

/** Brings notifications to people who aren't looking at the app right now. */
export interface NotificationSource {
  readonly channels: readonly Delivery['by'][];
  /** Resolves once it was accepted, which isn't the same as read. */
  deliver(delivery: Delivery): Promise<void>;
}
