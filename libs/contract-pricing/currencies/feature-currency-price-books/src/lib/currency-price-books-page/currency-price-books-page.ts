import { Component, inject } from '@angular/core';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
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
import { MARKET_STATUSES } from '@marketplace/entities/market/model';
import { MarketWays } from '@marketplace/entities/market/ui';
import { CurrencyPriceBooksPageTable } from '../currency-price-books-page-table/currency-price-books-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-listings', label: 'Listings: highest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: MARKET_STATUSES, isMain: true },
];

/** Price books for each currency and market. */
@Component({
  selector: 'contract-pricing-currency-price-books-page',
  imports: [
    CurrencyPriceBooksPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './currency-price-books-page.html',
})
export class CurrencyPriceBooksPage {
  private readonly store = inject(CurrenciesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly markets = this.store.markets(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Currency price books',
      description: 'Price books for each currency and market.',
      isPrivate: true,
    }));
  }
}
