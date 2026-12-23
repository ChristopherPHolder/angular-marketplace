import { Component, computed, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceCard,
  SupplierPriceHighlight,
  SupplierPriceInspector,
  SupplierPriceLabel,
  SupplierPriceTitlePipe,
} from '@marketplace/entities/supplier-price/ui';
import { CostRecordPageFacts } from '../cost-record-page-facts/cost-record-page-facts';
import { CostRecordPageStory } from '../cost-record-page-story/cost-record-page-story';

/** One price, its source and how it moved. */
@Component({
  selector: 'contract-pricing-cost-record-page',
  imports: [
    ActionsMenu,
    Arrangement,
    CostRecordPageFacts,
    CostRecordPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    SupplierPriceCard,
    SupplierPriceHighlight,
    SupplierPriceInspector,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './cost-record-page.html',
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
export class CostRecordPage {
  private readonly store = inject(CostInputsStore);

  protected readonly id = injectRouteId();
  protected readonly supplierPrice = this.store.supplierPrice(this.id);
  private readonly around = this.store.supplierPrices(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const supplierPrice = this.supplierPrice.hasValue()
      ? this.supplierPrice.value()
      : undefined;
    return [
      { label: 'Valid until', at: supplierPrice?.validUntil },
      { label: 'Updated', at: supplierPrice?.updatedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const supplierPrice = this.supplierPrice.hasValue()
        ? this.supplierPrice.value()
        : undefined;
      return {
        title: supplierPrice
          ? supplierPriceTitle(supplierPrice)
          : 'Cost record',
        description: supplierPrice?.note,
        isPrivate: true,
      };
    });
  }
}
