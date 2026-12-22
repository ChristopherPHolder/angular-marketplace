import { Signal } from '@angular/core';
import { OfflineWrite } from './waiting-writes';

/**
 * Sends changes, now or once there is a connection again.
 * `core/offline/data-access` provides it.
 */
export abstract class OfflineQueue {
  /** What the browser says. Being online doesn't promise that the backend answers. */
  abstract readonly isOnline: Signal<boolean>;
  /** Oldest first. */
  abstract readonly waiting: Signal<readonly OfflineWrite[]>;
  /** Changes that waited, and that the backend then didn't accept. */
  abstract readonly refused: Signal<readonly OfflineWrite[]>;

  /**
   * Resolves with `sent` when the backend has it, or a newer change to the same
   * thing, and with `waiting` when it goes later.
   * Rejects with an `ApiError` when the backend refuses it right away.
   */
  abstract send(write: OfflineWrite): Promise<'sent' | 'waiting'>;

  /** Somebody saw that changes were refused. */
  abstract dismissRefused(): void;
}
