import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { CompareTrayCount } from '../compare-tray-count';

/** A sign with a word, and the number on it. */
@Component({
  selector: 'discovery-compare-tray-compact',
  imports: [Button, Icon, MarketLink, NotificationDot, TextPipe],
  template: `@let one = counts()[0];
    <a dsButton variant="secondary" size="small" [coreMarketLink]="one.path"
      ><ds-icon [name]="one.icon" /> {{ one.name | text }}
      <ds-notification-dot
        [count]="total()"
        [label]="'{count} waiting' | text: { count: total() }"
        [visible]="total() > 0"
    /></a>`,
})
export class CompareTrayCompact {
  readonly counts = input.required<readonly CompareTrayCount[]>();

  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
