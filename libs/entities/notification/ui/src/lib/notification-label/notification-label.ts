import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  Notification,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-notification-label',
  imports: [Icon, MarketLink],
  templateUrl: './notification-label.html',
  styleUrl: './notification-label.scss',
})
export class NotificationLabel {
  readonly notification = input.required<Notification>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    notificationTitle(this.notification()),
  );
}
