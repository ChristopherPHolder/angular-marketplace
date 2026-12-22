import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
  notificationOption,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import { NotificationHighlight } from '../notification-highlight/notification-highlight';

/** The top of a page about one notification. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-notification-header',
  imports: [Badge, DatePipe, Icon, NotificationHighlight, TextPipe],
  templateUrl: './notification-header.html',
  styleUrl: './notification-header.scss',
})
export class NotificationHeader {
  readonly notification = input.required<Notification>();

  protected readonly title = computed(() =>
    notificationTitle(this.notification()),
  );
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
