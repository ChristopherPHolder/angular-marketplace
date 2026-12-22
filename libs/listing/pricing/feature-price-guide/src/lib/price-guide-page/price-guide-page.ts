import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { PriceGuidePageFigures } from '../price-guide-page-figures/price-guide-page-figures';
import { PriceGuidePageMainSection } from '../price-guide-page-main-section/price-guide-page-main-section';
import { PriceGuidePageRelatedSection } from '../price-guide-page-related-section/price-guide-page-related-section';

const REQUEST: ListRequest = { pageSize: 6 };

/** What things like this cost right now. */
@Component({
  selector: 'listing-price-guide-page',
  imports: [
    ErrorMessage,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    PriceGuidePageFigures,
    PriceGuidePageMainSection,
    PriceGuidePageRelatedSection,
    Slot,
  ],
  template: `<core-page-layout page="listing/pricing/price-guide">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Price guide"
        intro="What things like this cost right now."
      />
      <listing-price-guide-page-figures [counts]="counts" />
      @if (list.hasValue()) {
        <listing-price-guide-page-main-section [items]="list.value().items" />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <entity-listing-skeleton like="card" [count]="3" />
      }
      <listing-price-guide-page-related-section />
    </ng-template>
  </core-page-layout>`,
})
export class PriceGuidePage {
  private readonly store = inject(PricingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    reserved: this.store.count({ status: 'reserved' }),
  };

  constructor() {
    describePage(() => ({
      title: 'Price guide',
      description: 'What things like this cost right now.',
    }));
  }
}
