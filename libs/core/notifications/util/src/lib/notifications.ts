import { Service, Signal, computed, inject, signal } from '@angular/core';
import {
  MarketStore,
  NotificationRule,
} from '@marketplace/core/configuration/util';

export interface NewNotification {
  /** What it is about, such as `offer.accepted`. */
  readonly topic: string;
  /** In English, with `{name}` for each value. Markets can replace it. */
  readonly text: string;
  readonly values?: Readonly<Record<string, string | number>>;
  readonly tone?: 'neutral' | 'success' | 'warning' | 'danger';
  readonly action?: {
    readonly label: string;
    readonly name: string;
    readonly params?: Readonly<Record<string, string>>;
  };
}

export interface Notification extends NewNotification {
  readonly id: number;
  readonly show: NotificationRule['show'];
}

/** One place to push to. The market's rules decide where a topic appears. */
@Service()
export class Notifications {
  private readonly market = inject(MarketStore);
  private readonly all = signal<readonly Notification[]>([]);
  private lastId = 0;

  readonly open = this.all.asReadonly();

  push(notification: NewNotification): void {
    this.all.update((all) => [
      ...all,
      {
        ...notification,
        id: ++this.lastId,
        show: this.placeFor(notification.topic),
      },
    ]);
  }

  /** What was pushed about something, newest last, also when it isn't shown. */
  about(topic: string): Signal<readonly Notification[]> {
    return computed(() => this.all().filter((one) => one.topic === topic));
  }

  dismiss(id: number): void {
    this.all.update((all) => all.filter((one) => one.id !== id));
  }

  private placeFor(topic: string): NotificationRule['show'] {
    const { notifications } = this.market.configuration();
    return notifications.find((rule) => rule.topic === topic)?.show ?? 'toast';
  }
}
