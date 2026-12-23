import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Notification } from '@marketplace/entities/notification/model';

import { NotificationTitlePipe } from '../notification-title-pipe';

/** What happened to one notification and what is still ahead, from its dates. */
@Component({
  selector: 'entity-notification-activity',
  imports: [DatePipe, NotificationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './notification-activity.html',
  styleUrl: './notification-activity.scss',
})
export class NotificationActivity {
  readonly notification = input.required<Notification>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Sent', at: this.notification().sentAt },
      { label: 'Read', at: this.notification().readAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
