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
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MARKET_STATUSES } from '@marketplace/entities/market/model';
import { MarketWays } from '@marketplace/entities/market/ui';
import { LocalSellingRulesPageTable } from '../local-selling-rules-page-table/local-selling-rules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-listings', label: 'Listings: highest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: MARKET_STATUSES, isMain: true },
];

/** What each country asks of a seller. */
@Component({
  selector: 'cross-border-local-selling-rules-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    LocalSellingRulesPageTable,
    MarketWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './local-selling-rules-page.html',
})
export class LocalSellingRulesPage {
  private readonly store = inject(LocalRulesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly markets = this.store.markets(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Local selling rules',
      description: 'What each country asks of a seller.',
      isPrivate: true,
    }));
  }
}
