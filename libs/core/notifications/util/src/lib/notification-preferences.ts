import { Injectable, Signal, signal } from '@angular/core';
import { DeliveryPreferences, USUAL_DELIVERY } from './deliveries';

/**
 * How whoever is signed in wants to be reached. `core/notifications/data-access`
 * provides it. Until then, and for visitors, it is what is usual.
 */
@Injectable({ providedIn: 'root', useFactory: () => new UsualPreferences() })
export abstract class NotificationPreferences {
  abstract readonly current: Signal<DeliveryPreferences>;
  abstract readonly status: Signal<'loading' | 'ready' | 'failed'>;
  /** Counts at once. Rejects, and takes it back, when it couldn't be kept. */
  abstract change(changes: Partial<DeliveryPreferences>): Promise<void>;
  abstract reload(): void;
}

class UsualPreferences extends NotificationPreferences {
  readonly current = signal(USUAL_DELIVERY).asReadonly();
  readonly status = signal('ready' as const).asReadonly();

  async change(): Promise<void> {
    throw new Error('Add provideNotifications() to the application');
  }

  reload(): void {
    // Always the same.
  }
}
