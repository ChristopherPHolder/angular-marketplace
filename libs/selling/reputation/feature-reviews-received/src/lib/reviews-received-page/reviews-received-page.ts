import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReputationStore } from '@marketplace/selling/reputation/data-access';
import { ReceivedReview } from '../received-review/received-review';

const ORDERS: readonly ListOrder[] = [
  { value: '-writtenAt', label: 'Newest first' },
  { value: 'rating', label: 'Fewest stars first' },
  { value: '-helpful', label: 'Most helpful first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'answer',
    label: 'Answer',
    isMain: true,
    options: [{ value: '-', label: 'Without an answer' }],
  },
  {
    name: 'rating',
    label: 'Rating',
    options: [
      { value: '4..5', label: '4 and 5 stars' },
      { value: '3', label: '3 stars' },
      { value: '1..2', label: '1 and 2 stars' },
    ],
  },
];

/** Everything buyers wrote, with a place to answer. */
@Component({
  selector: 'selling-reviews-received-page',
  imports: [
    Button,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReceivedReview,
    Slot,
    TextPipe,
  ],
  templateUrl: './reviews-received-page.html',
  styleUrl: './reviews-received-page.scss',
})
export class ReviewsReceivedPage {
  private readonly store = inject(ReputationStore);
  private readonly permissions = inject(Permissions);

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.reputation.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-writtenAt',
    filters: ['answer', 'rating'],
    pageSize: 12,
  });
  protected readonly list = keepShowing(
    this.store.list(() => this.address.request()),
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({ title: 'Reviews received', isPrivate: true }));
  }
}
