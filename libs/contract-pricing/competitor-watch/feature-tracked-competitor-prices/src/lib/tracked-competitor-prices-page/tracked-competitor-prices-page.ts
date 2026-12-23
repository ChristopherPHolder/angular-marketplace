import { Component, computed, inject, signal } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
} from '@marketplace/entities/listing/model';
import { ListingWays } from '@marketplace/entities/listing/ui';
import { TrackedCompetitorPricesPageTable } from '../tracked-competitor-prices-page-table/tracked-competitor-prices-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: LISTING_STATUSES, isMain: true },
  { name: 'saleMode', label: 'Sold by', options: LISTING_SALE_MODE_OPTIONS },
];

/** Offers elsewhere that you watch. */
@Component({
  selector: 'contract-pricing-tracked-competitor-prices-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    ListingWays,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TrackedCompetitorPricesPageTable,
  ],
  templateUrl: './tracked-competitor-prices-page.html',
})
export class TrackedCompetitorPricesPage {
  private readonly store = inject(CompetitorWatchStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('contract-pricing.competitor-watch.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Tracked competitor prices',
      description: 'Offers elsewhere that you watch.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
