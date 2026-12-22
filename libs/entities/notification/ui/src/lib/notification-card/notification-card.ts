import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  NOTIFICATION_STATUSES,
  Notification,
  notificationOption,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { NotificationHighlight } from '../notification-highlight/notification-highlight';

/** Notification for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-notification-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NotificationHighlight,
    TextPipe,
  ],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.scss',
})
export class NotificationCard {
  readonly notification = input.required<Notification>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    notificationTitle(this.notification()),
  );
  protected readonly status = computed(() =>
    notificationOption(NOTIFICATION_STATUSES, this.notification().status),
  );
}
