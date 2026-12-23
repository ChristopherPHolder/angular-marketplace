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
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CATEGORY_STATUSES } from '@marketplace/entities/category/model';
import { CategoryWays } from '@marketplace/entities/category/ui';
import { TradeRestrictionsPageTable } from '../trade-restrictions-page-table/trade-restrictions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATEGORY_STATUSES, isMain: true },
];

/** Bans and licences by country. */
@Component({
  selector: 'cross-border-trade-restrictions-page',
  imports: [
    CategoryWays,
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
    TradeRestrictionsPageTable,
  ],
  templateUrl: './trade-restrictions-page.html',
})
export class TradeRestrictionsPage {
  private readonly store = inject(RestrictionsStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
  });
  protected readonly categories = this.store.categories(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Trade restrictions',
      description: 'Bans and licences by country.',
      isPrivate: true,
    }));
  }
}
