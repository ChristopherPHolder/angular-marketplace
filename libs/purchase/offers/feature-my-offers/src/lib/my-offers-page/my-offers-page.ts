import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OFFER_STATUSES } from '@marketplace/entities/offer/model';
import { OfferWays } from '@marketplace/entities/offer/ui';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { MyOffersPageTable } from '../my-offers-page-table/my-offers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-madeAt', label: 'Newest first' },
  { value: 'madeAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: OFFER_STATUSES, isMain: true },
];

/** The offers you made, and what came back. */
@Component({
  selector: 'purchase-my-offers-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyOffersPageTable,
    OfferWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-offers-page.html',
})
export class MyOffersPage {
  private readonly store = inject(OffersStore);

  protected readonly address = injectListAddress({
    sort: '-madeAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My offers',
      description: 'The offers you made, and what came back.',
      isPrivate: true,
    }));
  }
}
