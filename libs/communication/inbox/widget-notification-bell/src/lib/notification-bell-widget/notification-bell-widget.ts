import { Component, computed, inject } from '@angular/core';
import { InboxStore } from '@marketplace/communication/inbox/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { NotificationBellCount } from '../notification-bell-count';
import { NotificationBellOptions } from '../notification-bell-options';

/** How many things somebody has not read yet. */
@Component({
  selector: 'communication-notification-bell-widget',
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
export class NotificationBellWidget {
  private readonly widget = injectWidget<NotificationBellOptions>();
  private readonly store = inject(InboxStore);
  private readonly fresh = this.store.count({ status: 'unread' });
  protected readonly counts = computed((): readonly NotificationBellCount[] => [
    {
      name: 'Unread',
      icon: 'bell',
      path: 'communication/inbox',
      count: this.fresh() ?? 0,
    },
  ]);
  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
