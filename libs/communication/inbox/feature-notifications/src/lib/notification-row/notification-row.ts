import { Component, computed, inject, input, output } from '@angular/core';
import { AgoPipe, DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  TopicGroupName,
  topicGroupOf,
} from '@marketplace/core/notifications/util';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Notification } from '@marketplace/entities/notification/model';

const ICONS: Readonly<Record<TopicGroupName, IconName>> = {
  orders: 'package',
  offers: 'tag',
  messages: 'message',
  finds: 'search',
  shop: 'store',
  news: 'bell',
  safety: 'shield',
};

/** One of them. Pressing it goes to what it is about. */
@Component({
  selector: 'communication-notification-row',
  imports: [AgoPipe, Button, DatePipe, Icon, MarketLink, TextPipe],
  templateUrl: './notification-row.html',
  styleUrl: './notification-row.scss',
  host: {
    '[attr.data-tone]': 'notification().tone',
    '[class.new]': "notification().status === 'unread' && !isAway()",
    '[class.away]': 'isAway()',
  },
})
export class NotificationRow {
  private readonly modules = inject(Modules);

  readonly notification = input.required<Notification>();
  /** It was put away just now. */
  readonly isAway = input(false);
  /** So the hours tell more than the date. */
  readonly isRecent = input(false);

  readonly read = output();
  readonly putAway = output();
  readonly takeBack = output();

  protected readonly icon = computed(
    () => ICONS[topicGroupOf(this.notification().topic).name],
  );
  /** What it was written from fits every language. Otherwise it is as it was sent. */
  protected readonly title = computed(() => {
    const { title, pattern } = this.notification();
    return pattern ?? { text: title, values: undefined };
  });
  /** Nowhere, when the market switched that off since. */
  protected readonly link = computed(() => {
    const { link } = this.notification();
    return link && this.modules.hasPage(link) ? link : undefined;
  });
}
