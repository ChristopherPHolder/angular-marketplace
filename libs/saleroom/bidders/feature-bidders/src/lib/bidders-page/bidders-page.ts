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
  BIDDER_STATUSES,
  BIDDER_WAY_OPTIONS,
  BidderStatus,
} from '@marketplace/entities/bidder/model';
import { BidderWays } from '@marketplace/entities/bidder/ui';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { BiddersPageTable } from '../bidders-page-table/bidders-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'paddle', label: 'From A to Z' },
  { value: '-bids', label: 'Bids: highest first' },
  { value: '-won', label: 'Lots won: highest first' },
  { value: '-registeredAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BIDDER_STATUSES, isMain: true },
  { name: 'way', label: 'Bids', options: BIDDER_WAY_OPTIONS },
];

/** Everybody registered for a sale. */
@Component({
  selector: 'saleroom-bidders-page',
  imports: [
    Alert,
    BidderWays,
    BiddersPageTable,
    BulkActions,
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
  templateUrl: './bidders-page.html',
})
export class BiddersPage {
  private readonly store = inject(BiddersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('saleroom.bidders.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'paddle',
    filters: ['status', 'way'],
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
      title: 'Bidders',
      description: 'Everybody registered for a sale.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: BidderStatus): Promise<void> {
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
    status: BidderStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
