import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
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
  ListingStatus,
} from '@marketplace/entities/listing/model';
import { ListingWays } from '@marketplace/entities/listing/ui';
import { ListingScreeningStore } from '@marketplace/trust-safety/listing-screening/data-access';
import { ScreenedListingsPageTable } from '../screened-listings-page-table/screened-listings-page-table';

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

/** What the rules caught and what a person still checks. */
@Component({
  selector: 'trust-safety-screened-listings-page',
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
    ScreenedListingsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './screened-listings-page.html',
})
export class ScreenedListingsPage {
  private readonly store = inject(ListingScreeningStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('trust-safety.listing-screening.manage'),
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
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Screened listings',
      description: 'What the rules caught and what a person still checks.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ListingStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: ListingStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
