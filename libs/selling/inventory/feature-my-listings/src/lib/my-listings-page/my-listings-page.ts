import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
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
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  LISTING_SALE_MODE_OPTIONS,
  Listing,
  ListingStatus,
} from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { listingSteps } from '@marketplace/selling/inventory/util';
import { InventoryTable } from '../inventory-table/inventory-table';
import { InventoryTabs } from '../inventory-tabs/inventory-tabs';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'quantity', label: 'Running out first' },
  { value: '-views', label: 'Most looked at first' },
  { value: 'views', label: 'Least looked at first' },
  { value: '-price', label: 'Highest price first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'saleMode', label: 'Sold by', options: LISTING_SALE_MODE_OPTIONS },
  { name: 'quantity', label: 'In stock' },
];
/** What is over is in the archive. */
const AT_WORK = 'live,reserved,paused,review,rejected,draft';

/** Everything a seller has on offer, or is getting ready. */
@Component({
  selector: 'selling-my-listings-page',
  imports: [
    Alert,
    BulkActions,
    Button,
    ErrorMessage,
    InventoryTable,
    InventoryTabs,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-listings-page.html',
  styleUrl: './my-listings-page.scss',
})
export class MyListingsPage {
  private readonly store = inject(InventoryStore);
  private readonly permissions = inject(Permissions);

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.inventory.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode', 'quantity'],
  });
  protected readonly list = this.store.list(() => {
    const asked = this.address.request();
    return { ...asked, filters: { status: AT_WORK, ...asked.filters } };
  });
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  private readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.stepsOf(one)),
  );
  protected readonly ids = computed(() => [...this.chosen()].join());
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'My listings', isPrivate: true }));
  }

  protected move(listing: Listing, status: ListingStatus): Promise<boolean> {
    return this.work.run(() => this.store.move(listing, status));
  }

  protected async moveAll(status: ListingStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.stepsOf(one).some(({ value }) => value === status),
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

  private stepsOf(listing: Listing) {
    return listingSteps(this.store.nextOf(listing));
  }
}
