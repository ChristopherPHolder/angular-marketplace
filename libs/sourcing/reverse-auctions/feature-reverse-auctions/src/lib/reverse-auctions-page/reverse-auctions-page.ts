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
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
  AuctionSaleStatus,
} from '@marketplace/entities/auction-sale/model';
import { AuctionSaleWays } from '@marketplace/entities/auction-sale/ui';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { ReverseAuctionsPageTable } from '../reverse-auctions-page-table/reverse-auctions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-premium', label: 'Buyer’s premium: highest first' },
  { value: '-lots', label: 'Lots: highest first' },
  { value: 'total', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: AUCTION_SALE_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Where', options: AUCTION_SALE_KIND_OPTIONS },
];

/** Planned, running and finished bidding rounds. */
@Component({
  selector: 'sourcing-reverse-auctions-page',
  imports: [
    Alert,
    AuctionSaleWays,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReverseAuctionsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './reverse-auctions-page.html',
})
export class ReverseAuctionsPage {
  private readonly store = inject(ReverseAuctionsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('sourcing.reverse-auctions.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status', 'kind'],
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
      title: 'Reverse auctions',
      description: 'Planned, running and finished bidding rounds.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: AuctionSaleStatus): Promise<void> {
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
    status: AuctionSaleStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
