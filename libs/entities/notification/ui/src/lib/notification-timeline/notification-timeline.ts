import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { NotificationTitlePipe } from '../notification-title-pipe';

/** Notifications in the order of read, month by month. */
@Component({
  selector: 'entity-notification-timeline',
  imports: [DatePipe, MarketLink, NotificationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './notification-timeline.html',
  styleUrl: './notification-timeline.scss',
})
export class NotificationTimeline {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.notifications()
      .filter((one) => one.readAt)
      .sort((a, b) => (a.readAt ?? '').localeCompare(b.readAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Notification[]>();
    for (const one of dated) {
      const month = (one.readAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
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
