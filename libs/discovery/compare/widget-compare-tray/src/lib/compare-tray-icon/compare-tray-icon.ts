import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { CompareTrayCount } from '../compare-tray-count';

/** Only the sign, for a header. */
@Component({
  selector: 'discovery-compare-tray-icon',
  imports: [Button, Icon, MarketLink, NotificationDot, TextPipe],
  template: `@let one = counts()[0];
    <a
      dsButton
      variant="ghost"
      iconOnly
      [attr.aria-label]="
        '{name}: {count}' | text: { name: one.name | text, count: total() }
      "
      [coreMarketLink]="one.path"
      ><ds-icon [name]="one.icon" />
      <ds-notification-dot
        [count]="total()"
        [label]="'{count} waiting' | text: { count: total() }"
        [visible]="total() > 0"
    /></a>`,
  styles: `
    a {
      position: relative;
    }
    ds-notification-dot {
      position: absolute;
      inset-block-start: 2px;
      inset-inline-end: 2px;
    }
  `,
})
export class CompareTrayIcon {
  readonly counts = input.required<readonly CompareTrayCount[]>();

  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
