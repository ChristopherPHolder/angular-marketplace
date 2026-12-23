import { Component, computed, inject } from '@angular/core';
import { MessagesStore } from '@marketplace/communication/messages/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { UnreadMessagesCount } from '../unread-messages-count';
import { UnreadMessagesOptions } from '../unread-messages-options';

/** How many messages wait for an answer. */
@Component({
  selector: 'communication-unread-messages-widget',
  imports: [Button, Icon, MarketLink, NotificationDot, TextPipe],
  template: `@let one = counts()[0];
    <a dsButton variant="secondary" size="small" [coreMarketLink]="one.path">
      <ds-icon [name]="one.icon" /> {{ one.name | text }}
      <ds-notification-dot
        [count]="total()"
        [label]="'{count} waiting' | text: { count: total() }"
        [visible]="total() > 0"
      />
    </a>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class UnreadMessagesWidget {
  private readonly widget = injectWidget<UnreadMessagesOptions>();
  private readonly store = inject(MessagesStore);
  private readonly latest = this.store.list(() => ({
    sort: '-lastMessageAt',
    pageSize: 24,
  }));
  private readonly waiting = computed(() =>
    (this.latest.hasValue() ? (this.latest.value()?.items ?? []) : []).reduce(
      (sum, { unread }) => sum + unread,
      0,
    ),
  );

  protected readonly counts = computed((): readonly UnreadMessagesCount[] => [
    {
      name: 'New messages',
      icon: 'message',
      path: 'communication/messages',
      count: this.waiting(),
    },
  ]);
  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
