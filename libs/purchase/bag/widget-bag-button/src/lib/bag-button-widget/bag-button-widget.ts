import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { BagButtonCount } from '../bag-button-count';
import { BagButtonOptions } from '../bag-button-options';

/** The way to the bag, with how much is in it. */
@Component({
  selector: 'purchase-bag-button-widget',
  imports: [Button, Icon, MarketLink, NotificationDot, TextPipe],
  template: `@let one = counts()[0];
    <a dsButton variant="secondary" size="small" [coreMarketLink]="one.path">
      <ds-icon [name]="one.icon" />
      <span class="name">{{ one.name | text }}</span>
      @if (total() > 0) {
        <ds-notification-dot
          [count]="total()"
          [label]="'{count} waiting' | text: { count: total() }"
        />
      }
    </a>`,
  styles: `
    :host {
      display: block;
    }

    /* The picture says enough where the market's name needs the room. */
    @media (max-width: 479px) {
      .name {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
    }
  `,
})
export class BagButtonWidget {
  private readonly widget = injectWidget<BagButtonOptions>();
  private readonly store = inject(BagStore);

  protected readonly counts = computed((): readonly BagButtonCount[] => [
    {
      name: 'Bag',
      icon: 'bag',
      path: 'purchase/bag',
      count: this.store.count(),
    },
  ]);
  protected readonly total = computed(() =>
    this.counts().reduce((sum, { count }) => sum + count, 0),
  );
}
