import { Component, computed, inject } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { OverviewStore } from '@marketplace/orders/overview/data-access';
import { WaitingForYouCount } from '../waiting-for-you-count';
import {
  WaitingForYouOptions,
  readWaitingForYouOptions,
} from '../waiting-for-you-options';

/** Orders somebody has to do something about, or can look forward to. */
@Component({
  selector: 'orders-waiting-for-you-widget',
  imports: [Icon, MarketLink, NumberPipe, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ul>
      @for (one of counts(); track one.name) {
        <li>
          <a [coreMarketLink]="one.path">
            <ds-icon [name]="one.icon" /> <span>{{ one.name | text }}</span>
            <strong>{{ one.count | number }}</strong>
            <ds-icon name="chevron-right" />
          </a>
        </li>
      }
    </ul>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: grid;
      grid-template-columns: auto 1fr auto auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      min-block-size: 44px;
      border-block-end: 1px solid var(--color-border);
      color: inherit;
      text-decoration: none;
    }
  `,
})
export class WaitingForYouWidget {
  private readonly widget = injectWidget<WaitingForYouOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OverviewStore);
  protected readonly options = readWaitingForYouOptions(this.widget.options);
  private readonly ready = this.store.count({ status: 'ready' });
  private readonly shipped = this.store.count({ status: 'shipped' });
  private readonly placed = this.store.count({ status: 'placed' });
  protected readonly counts = computed((): readonly WaitingForYouCount[] => [
    {
      name: 'Ready for pickup',
      icon: 'store',
      path: 'orders/history',
      count: this.ready() ?? 0,
    },
    {
      name: 'On its way',
      icon: 'truck',
      path: 'orders/history',
      count: this.shipped() ?? 0,
    },
    {
      name: 'Waiting for your payment',
      icon: 'credit-card',
      path: 'orders/history',
      count: this.placed() ?? 0,
    },
  ]);
}
