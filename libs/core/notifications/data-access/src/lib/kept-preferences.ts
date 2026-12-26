import { Service, computed, inject, resource, signal } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  DeliveryPreferences,
  NotificationPreferences,
  readDeliveryPreferences,
} from '@marketplace/core/notifications/util';
import { Session } from '@marketplace/core/session/util';

/** Kept by the backend, so every device of somebody follows them. */
@Service({ autoProvided: false })
export class KeptPreferences extends NotificationPreferences {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  private readonly path = computed(() => {
    // A page can start before its market is there.
    const { market } = this.market.configuration();
    return market && this.session.user()
      ? `markets/${market}/settings/account/preferences/notification-settings`
      : undefined;
  });
  private readonly kept = resource({
    // Another person has the same path, and other wishes.
    params: () => {
      const [path, person] = [this.path(), this.session.user()?.id];
      return path && person ? { path, person } : undefined;
    },
    loader: ({ params }) => this.api.get<unknown>(params.path),
  });
  /** What was changed here, until the next person signs in. */
  private readonly saving = signal(Promise.resolve());

  readonly current = computed(() =>
    readDeliveryPreferences(
      this.kept.hasValue() ? this.kept.value() : undefined,
    ),
  );
  readonly status = computed(() => {
    if (this.kept.error()) return 'failed';
    return this.kept.isLoading() ? 'loading' : 'ready';
  });

  async change(changes: Partial<DeliveryPreferences>): Promise<void> {
    const path = this.path();
    if (!path) throw new Error('Only for people who are signed in');
    const before = this.current();
    const next = { ...before, ...changes };
    this.kept.set(next);
    // One after the other, or an earlier choice could arrive last.
    const saved = this.saving().then(async () => {
      await this.api.put(path, next);
    });
    this.saving.set(saved.catch(() => undefined));
    try {
      await saved;
    } catch (error) {
      if (this.kept.value() === next) this.kept.set(before);
      throw error;
    }
  }

  reload(): void {
    this.kept.reload();
  }
}
