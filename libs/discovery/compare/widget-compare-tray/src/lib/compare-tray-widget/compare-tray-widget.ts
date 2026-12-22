import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import { CompareTrayCount } from '../compare-tray-count';
import { CompareTrayOptions } from '../compare-tray-options';

/**
 * How many somebody has put aside to compare, wherever they are in the market.
 */
@Component({
  selector: 'discovery-compare-tray-widget',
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
export class CompareTrayWidget {
  private readonly widget = injectWidget<CompareTrayOptions>();
  private readonly store = inject(CompareStore);

  protected readonly counts = computed((): readonly CompareTrayCount[] => [
    {
      name: 'To compare',
      icon: 'compare',
      path: 'discovery/compare/compare',
      count: this.store.ids().length,
    },
  ]);
  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
