import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import {
  DeliveryPreferences,
  NotificationPreferences,
  USUAL_DELIVERY,
} from '@marketplace/core/notifications/util';

/** Keeps wishes in memory. Arrange with `setStatus()` and `failNext()`. */
@Service({ autoProvided: false })
export class NotificationPreferencesFake extends NotificationPreferences {
  private readonly wishes = signal(USUAL_DELIVERY);
  private readonly state = signal<'loading' | 'ready' | 'failed'>('ready');
  private fails = false;

  readonly current = this.wishes.asReadonly();
  readonly status = this.state.asReadonly();

  async change(changes: Partial<DeliveryPreferences>): Promise<void> {
    // As with a backend, the page is drawn once more before the answer comes.
    await new Promise((resolve) => setTimeout(resolve));
    if (this.fails) {
      this.fails = false;
      throw new Error('Not kept');
    }
    this.wishes.update((wishes) => ({ ...wishes, ...changes }));
  }

  reload(): void {
    this.state.set('ready');
  }

  setStatus(status: 'loading' | 'ready' | 'failed'): void {
    this.state.set(status);
  }

  failNext(): void {
    this.fails = true;
  }
}

/** @param wishes what somebody chose. The rest is what is usual. */
export function provideNotificationPreferencesFake(
  wishes: Partial<DeliveryPreferences> = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: NotificationPreferencesFake,
      useFactory: () => {
        const fake = new NotificationPreferencesFake();
        void fake.change(wishes);
        return fake;
      },
    },
    {
      provide: NotificationPreferences,
      useExisting: NotificationPreferencesFake,
    },
  ]);
}
