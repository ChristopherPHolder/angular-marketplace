import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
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
import { AUCTION_SALE_KIND_OPTIONS } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleCard,
  AuctionSaleWays,
} from '@marketplace/entities/auction-sale/ui';
import { CatalogsStore } from '@marketplace/saleroom/catalogs/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-premium', label: 'Buyer’s premium: highest first' },
  { value: '-lots', label: 'Lots: highest first' },
  { value: 'total', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Where', options: AUCTION_SALE_KIND_OPTIONS },
];

/** Coming sales and what is in them. */
@Component({
  selector: 'saleroom-sale-catalogs-page',
  imports: [
    Arrangement,
    AuctionSaleCard,
    AuctionSaleWays,
    Each,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './sale-catalogs-page.html',
})
export class SaleCatalogsPage {
  private readonly store = inject(CatalogsStore);

  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['kind'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Sale catalogs',
      description: 'Coming sales and what is in them.',
    }));
  }
}
