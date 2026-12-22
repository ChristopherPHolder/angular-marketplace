import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  NOTIFICATION_TONE_OPTIONS,
  Notification,
  notificationOption,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-notification-tile',
  imports: [Badge, CardLink, Icon, MarketLink, TextPipe],
  templateUrl: './notification-tile.html',
  styleUrl: './notification-tile.scss',
})
export class NotificationTile {
  readonly notification = input.required<Notification>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    notificationTitle(this.notification()),
  );
  protected readonly toneOption = computed(() =>
    notificationOption(NOTIFICATION_TONE_OPTIONS, this.notification().tone),
  );
}
