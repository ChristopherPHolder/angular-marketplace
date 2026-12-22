import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Notification } from '@marketplace/entities/notification/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { NotificationHighlight } from '../notification-highlight/notification-highlight';
import { NotificationLabel } from '../notification-label/notification-label';
import { NotificationTitlePipe } from '../notification-title-pipe';

/** Notification for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-notification-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NotificationHighlight,
    NotificationLabel,
    NotificationTitlePipe,
    TextPipe,
  ],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.scss',
})
export class NotificationCard {
  readonly notification = input.required<Notification>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
