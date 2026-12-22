import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { PriceGuidePageFigures } from '../price-guide-page-figures/price-guide-page-figures';
import { PriceGuidePageHeader } from '../price-guide-page-header/price-guide-page-header';
import { PriceGuidePageMainSection } from '../price-guide-page-main-section/price-guide-page-main-section';
import { PriceGuidePageRelatedSection } from '../price-guide-page-related-section/price-guide-page-related-section';
import { PriceGuidePageSkeleton } from '../price-guide-page-skeleton/price-guide-page-skeleton';

const REQUEST: ListRequest = { pageSize: 6 };

/** Price guide: What things like this cost right now. */
@Component({
  selector: 'listing-price-guide-page',
  imports: [
    ErrorMessage,
    PageLayout,
    PriceGuidePageFigures,
    PriceGuidePageHeader,
    PriceGuidePageMainSection,
    PriceGuidePageRelatedSection,
    PriceGuidePageSkeleton,
    Slot,
  ],
  template: `<core-page-layout page="listing/pricing/price-guide">
    <ng-template coreSlot="main">
      <listing-price-guide-page-header />
      <listing-price-guide-page-figures [counts]="counts" />
      @if (list.hasValue()) {
        <listing-price-guide-page-main-section
          [items]="list.value()?.items ?? []"
        />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <listing-price-guide-page-skeleton />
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
    inject(Seo).describe({
      title: 'Price guide',
      description: 'What things like this cost right now.',
    });
  }
}
