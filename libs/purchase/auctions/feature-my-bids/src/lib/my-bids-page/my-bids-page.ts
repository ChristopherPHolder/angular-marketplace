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
import { BID_STATUSES } from '@marketplace/entities/bid/model';
import { BidWays } from '@marketplace/entities/bid/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { MyBidsPageTable } from '../my-bids-page-table/my-bids-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BID_STATUSES, isMain: true },
];

/** Where you lead, and where somebody was quicker. */
@Component({
  selector: 'purchase-my-bids-page',
  imports: [
    BidWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyBidsPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-bids-page.html',
})
export class MyBidsPage {
  private readonly store = inject(AuctionsStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My bids',
      description: 'Where you lead, and where somebody was quicker.',
    }));
  }
}
