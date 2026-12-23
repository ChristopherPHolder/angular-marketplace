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
  /** The market decided that for this topic. Otherwise it goes where messages usually go. */
  readonly hasRule?: boolean;
}

/** One place to push to. The market's rules decide where a topic appears. */
@Service()
export class Notifications {
  private readonly market = inject(MarketStore);
  private readonly all = signal<readonly Notification[]>([]);
  private lastId = 0;

  readonly open = this.all.asReadonly();

  push(notification: NewNotification): void {
    const show = this.ruleFor(notification.topic);
    this.all.update((all) => [
      ...all,
      {
        ...notification,
        id: ++this.lastId,
        show: show ?? 'toast',
        hasRule: show !== undefined,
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

  private ruleFor(topic: string): NotificationRule['show'] | undefined {
    const { notifications } = this.market.configuration();
    return notifications.find((rule) => rule.topic === topic)?.show;
  }
}
