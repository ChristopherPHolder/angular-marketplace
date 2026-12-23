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
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MARKET_STATUSES } from '@marketplace/entities/market/model';
import { MarketWays } from '@marketplace/entities/market/ui';
import { PaymentMethodsByCountryPageTable } from '../payment-methods-by-country-page-table/payment-methods-by-country-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-listings', label: 'Listings: highest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: MARKET_STATUSES, isMain: true },
];

/** What each country can use. */
@Component({
  selector: 'cross-border-payment-methods-by-country-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketWays,
    PageHeading,
    PageLayout,
    PaymentMethodsByCountryPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-methods-by-country-page.html',
})
export class PaymentMethodsByCountryPage {
  private readonly store = inject(LocalPaymentsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly markets = this.store.markets(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Payment methods by country',
      description: 'What each country can use.',
      isPrivate: true,
    }));
  }
}
