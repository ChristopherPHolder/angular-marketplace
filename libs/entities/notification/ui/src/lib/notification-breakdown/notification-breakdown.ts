import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';

/** How many notifications there are of each kind. */
@Component({
  selector: 'entity-notification-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './notification-breakdown.html',
  styleUrl: './notification-breakdown.scss',
})
export class NotificationBreakdown {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'tone' | 'channel'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? NOTIFICATION_STATUSES
        : by === 'tone'
          ? NOTIFICATION_TONE_OPTIONS
          : NOTIFICATION_CHANNEL_OPTIONS;
    const all = this.notifications();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
