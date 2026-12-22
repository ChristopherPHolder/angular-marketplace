import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { PickedForYouPageFigures } from '../picked-for-you-page-figures/picked-for-you-page-figures';
import { PickedForYouPageMainSection } from '../picked-for-you-page-main-section/picked-for-you-page-main-section';
import { PickedForYouPageRelatedSection } from '../picked-for-you-page-related-section/picked-for-you-page-related-section';

const REQUEST: ListRequest = { pageSize: 6 };

/**
 * Chosen from what you looked at and saved. Hide what doesn't fit, and it gets
 * better.
 */
@Component({
  selector: 'discovery-picked-for-you-page',
  imports: [
    ErrorMessage,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    PickedForYouPageFigures,
    PickedForYouPageMainSection,
    PickedForYouPageRelatedSection,
    Slot,
  ],
  template: `<core-page-layout page="discovery/recommendations/picked-for-you">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Picked for you"
        intro="Chosen from what you looked at and saved. Hide what doesn’t fit, and it gets better."
      />
      <discovery-picked-for-you-page-figures [total]="total()" />
      @if (list.hasValue()) {
        <discovery-picked-for-you-page-main-section
          [items]="list.value().items"
        />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <entity-listing-skeleton like="card" [count]="3" />
      }
      <discovery-picked-for-you-page-related-section />
    </ng-template>
  </core-page-layout>`,
})
export class PickedForYouPage {
  private readonly store = inject(RecommendationsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Picked for you',
      description:
        "Chosen from what you looked at and saved. Hide what doesn't fit, and it gets better.",
    }));
  }
}
