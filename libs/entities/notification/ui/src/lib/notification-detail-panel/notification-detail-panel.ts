import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';

import { NotificationTitlePipe } from '../notification-title-pipe';

/** Everything about one notification beside a list, in groups that fold. */
@Component({
  selector: 'entity-notification-detail-panel',
  imports: [DatePipe, NotificationTitlePipe, TextPipe],
  templateUrl: './notification-detail-panel.html',
  styleUrl: './notification-detail-panel.scss',
})
export class NotificationDetailPanel {
  readonly notification = input.required<Notification>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly NOTIFICATION_TONE_OPTIONS = NOTIFICATION_TONE_OPTIONS;
  protected readonly NOTIFICATION_CHANNEL_OPTIONS =
    NOTIFICATION_CHANNEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.notification().id);
    this.copied.set(true);
  }
}
