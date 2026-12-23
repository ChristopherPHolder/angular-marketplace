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
  OrderLabel,
  OrderTile,
  OrderTitlePipe,
} from '@marketplace/entities/order/ui';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import { SalesContractPageFacts } from '../sales-contract-page-facts/sales-contract-page-facts';
import { SalesContractPageStory } from '../sales-contract-page-story/sales-contract-page-story';

/** What you both agreed on, in plain words. */
@Component({
  selector: 'purchase-sales-contract-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    MoneyPipe,
    OrderLabel,
    OrderTile,
    OrderTitlePipe,
    PageLayout,
    RecordHeading,
    SalesContractPageFacts,
    SalesContractPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-contract-page.html',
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
export class SalesContractPage {
  private readonly store = inject(ContractsStore);

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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
        title: order ? orderTitle(order) : 'Sales contract',
        description: order?.note,
        isPrivate: true,
      };
    });
  }
}
