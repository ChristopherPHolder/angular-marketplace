import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { orderTitle } from '@marketplace/entities/order/model';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import { SalesContractPageFacts } from '../sales-contract-page-facts/sales-contract-page-facts';
import { SalesContractPageHeading } from '../sales-contract-page-heading/sales-contract-page-heading';
import { SalesContractPageRelated } from '../sales-contract-page-related/sales-contract-page-related';
import { SalesContractPageSkeleton } from '../sales-contract-page-skeleton/sales-contract-page-skeleton';
import { SalesContractPageStory } from '../sales-contract-page-story/sales-contract-page-story';

/** What you both agreed on, in plain words. */
@Component({
  selector: 'purchase-sales-contract-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    Moments,
    PageLayout,
    SalesContractPageFacts,
    SalesContractPageHeading,
    SalesContractPageRelated,
    SalesContractPageSkeleton,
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
