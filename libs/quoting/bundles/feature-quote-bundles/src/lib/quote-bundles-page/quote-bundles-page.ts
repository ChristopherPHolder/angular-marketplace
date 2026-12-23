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
import { PRICE_LIST_STATUSES } from '@marketplace/entities/price-list/model';
import { PriceListWays } from '@marketplace/entities/price-list/ui';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import { QuoteBundlesPageTable } from '../quote-bundles-page-table/quote-bundles-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-discount', label: 'Off the list price: highest first' },
  { value: '-validFrom', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: PRICE_LIST_STATUSES,
    isMain: true,
  },
];

/** Bundles your team can add to a quote. */
@Component({
  selector: 'quoting-quote-bundles-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PriceListWays,
    QuoteBundlesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './quote-bundles-page.html',
})
export class QuoteBundlesPage {
  private readonly store = inject(BundlesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly priceLists = this.store.priceLists(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Quote bundles',
      description: 'Bundles your team can add to a quote.',
      isPrivate: true,
    }));
  }
}
