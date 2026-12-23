import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  OrderInspector,
  OrderLabel,
  OrderTile,
  OrderTitlePipe,
} from '@marketplace/entities/order/ui';
import { ServiceLevelsStore } from '@marketplace/seller-success/service-levels/data-access';
import { OrderBreachPageFacts } from '../order-breach-page-facts/order-breach-page-facts';
import { OrderBreachPageStory } from '../order-breach-page-story/order-breach-page-story';

/** The promise, what happened and the effect. */
@Component({
  selector: 'seller-success-order-breach-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    OrderBreachPageFacts,
    OrderBreachPageStory,
    OrderInspector,
    OrderLabel,
    OrderTile,
    OrderTitlePipe,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './order-breach-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class OrderBreachPage {
  private readonly store = inject(ServiceLevelsStore);

  protected readonly id = injectRouteId();
  protected readonly order = this.store.order(this.id);
  private readonly around = this.store.orders(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return [
      { label: 'Ordered', at: order?.placedAt },
      { label: 'Arrives', at: order?.expectedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const order = this.order.hasValue() ? this.order.value() : undefined;
      return {
        title: order ? orderTitle(order) : 'Order breach',
        description: order?.note,
        isPrivate: true,
      };
    });
  }
}
