import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { NotificationTitlePipe } from '../notification-title-pipe';

/** Up to four notifications next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-notification-comparison',
  imports: [DatePipe, MarketLink, NotificationTitlePipe, TextPipe],
  templateUrl: './notification-comparison.html',
  styleUrl: './notification-comparison.scss',
})
export class NotificationComparison {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.notifications()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.notifications().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Notification): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly NOTIFICATION_TONE_OPTIONS = NOTIFICATION_TONE_OPTIONS;
  protected readonly NOTIFICATION_CHANNEL_OPTIONS =
    NOTIFICATION_CHANNEL_OPTIONS;
}
