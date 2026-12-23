import { Component, input } from '@angular/core';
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

import { NotificationTitlePipe } from '../notification-title-pipe';

/** All notifications as one table for paper, with sums below. */
@Component({
  selector: 'entity-notification-list-sheet',
  imports: [DatePipe, NotificationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './notification-list-sheet.html',
  styleUrl: './notification-list-sheet.scss',
})
export class NotificationListSheet {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly NOTIFICATION_TONE_OPTIONS = NOTIFICATION_TONE_OPTIONS;
  protected readonly NOTIFICATION_CHANNEL_OPTIONS =
    NOTIFICATION_CHANNEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
