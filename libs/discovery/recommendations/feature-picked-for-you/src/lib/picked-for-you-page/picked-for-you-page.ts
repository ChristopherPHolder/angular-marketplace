import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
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
    PickedForYouPageMainSection,
    PickedForYouPageRelatedSection,
    Slot,
  ],
  templateUrl: './picked-for-you-page.html',
})
export class PickedForYouPage {
  private readonly store = inject(RecommendationsStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Picked for you',
      description:
        "Chosen from what you looked at and saved. Hide what doesn't fit, and it gets better.",
    }));
  }
}
