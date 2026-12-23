import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';

import { NotificationLabel } from '../notification-label/notification-label';
import { NotificationTitlePipe } from '../notification-title-pipe';

/** One notification on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-notification-print-sheet',
  imports: [DatePipe, NotificationLabel, NotificationTitlePipe, TextPipe],
  templateUrl: './notification-print-sheet.html',
  styleUrl: './notification-print-sheet.scss',
})
export class NotificationPrintSheet {
  readonly notification = input.required<Notification>();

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
