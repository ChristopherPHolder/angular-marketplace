import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
  notificationOption,
} from '@marketplace/entities/notification/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-notification-summary',
  imports: [Badge, DatePipe, TextPipe],
  templateUrl: './notification-summary.html',
  styleUrl: './notification-summary.scss',
})
export class NotificationSummary {
  readonly notification = input.required<Notification>();

  protected readonly status = computed(() =>
    notificationOption(NOTIFICATION_STATUSES, this.notification().status),
  );
  protected readonly toneOption = computed(() =>
    notificationOption(NOTIFICATION_TONE_OPTIONS, this.notification().tone),
  );
  protected readonly channelOption = computed(() =>
    notificationOption(
      NOTIFICATION_CHANNEL_OPTIONS,
      this.notification().channel,
    ),
  );
}
