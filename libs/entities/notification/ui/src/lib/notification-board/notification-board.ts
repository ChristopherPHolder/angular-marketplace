import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { NotificationTitlePipe } from '../notification-title-pipe';

/** Notifications in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-notification-board',
  imports: [DatePipe, MarketLink, NotificationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './notification-board.html',
  styleUrl: './notification-board.scss',
})
export class NotificationBoard {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    NOTIFICATION_STATUSES.map((status) => {
      const all = this.notifications().filter(
        (one) => one.status === status.value,
      );
      return { status, all };
    }),
  );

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
