import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
  notificationOption,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-notification-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, TextPipe],
  templateUrl: './notification-row.html',
  styleUrl: './notification-row.scss',
})
export class NotificationRow {
  readonly notification = input.required<Notification>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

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
