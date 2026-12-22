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
import { SalesContractPageHeader } from '../sales-contract-page-header/sales-contract-page-header';
import { SalesContractPageMainSection } from '../sales-contract-page-main-section/sales-contract-page-main-section';
import { SalesContractPageRelatedSection } from '../sales-contract-page-related-section/sales-contract-page-related-section';
import { SalesContractPageSkeleton } from '../sales-contract-page-skeleton/sales-contract-page-skeleton';
import { SalesContractPageSummary } from '../sales-contract-page-summary/sales-contract-page-summary';

/** What you both agreed on, in plain words. */
@Component({
  selector: 'purchase-sales-contract-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    Moments,
    PageLayout,
    SalesContractPageHeader,
    SalesContractPageMainSection,
    SalesContractPageRelatedSection,
    SalesContractPageSkeleton,
    SalesContractPageSummary,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-contract-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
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
