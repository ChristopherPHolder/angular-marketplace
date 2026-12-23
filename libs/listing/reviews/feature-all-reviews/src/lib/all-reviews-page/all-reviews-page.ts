import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReviewWays } from '@marketplace/entities/review/ui';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { AllReviewsPageTable } from '../all-reviews-page-table/all-reviews-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-writtenAt', label: 'Newest first' },
  { value: 'writtenAt', label: 'Oldest first' },
  { value: '-rating', label: 'Rating: highest first' },
  { value: '-helpful', label: 'Found helpful: highest first' },
];

/** From people who really bought it. */
@Component({
  selector: 'listing-all-reviews-page',
  imports: [
    AllReviewsPageTable,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReviewWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './all-reviews-page.html',
})
export class AllReviewsPage {
  private readonly store = inject(ReviewsStore);

  protected readonly address = injectListAddress({
    sort: '-writtenAt',
    always: { status: 'published' },
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'All reviews',
      description: 'From people who really bought it.',
    }));
  }
}
