import type { Effect } from 'effect';
import type { SourceError } from '@marketplace/core/sources/util';
import { NotificationMessage } from '@marketplace/core/notifications/util';

export interface Delivery {
  /** The person's id. Whoever delivers it knows how to reach them. */
  readonly to: string;
  readonly by: 'email' | 'text-message' | 'push';
  readonly message: NotificationMessage;
}

/** Brings notifications to people who aren't looking at the app right now. */
export interface NotificationSource {
  readonly channels: readonly Delivery['by'][];
  /** Done once it was accepted, which isn't the same as read. */
  deliver(delivery: Delivery): Effect.Effect<void, SourceError>;
}
