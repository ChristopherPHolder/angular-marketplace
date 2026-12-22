import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { BidStatus } from '@marketplace/entities/bid/model';
import { BidSkeleton } from '@marketplace/entities/bid/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { MyBidsPageBulkActions } from '../my-bids-page-bulk-actions/my-bids-page-bulk-actions';
import { MyBidsPageFilterBar } from '../my-bids-page-filter-bar/my-bids-page-filter-bar';
import { MyBidsPageTable } from '../my-bids-page-table/my-bids-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];

/** Where you lead, and where somebody was quicker. */
@Component({
  selector: 'purchase-my-bids-page',
  imports: [
    Alert,
    BidSkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    MyBidsPageBulkActions,
    MyBidsPageFilterBar,
    MyBidsPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-bids-page.html',
})
export class MyBidsPage {
  private readonly store = inject(AuctionsStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'My bids',
      description: 'Where you lead, and where somebody was quicker.',
    }));
  }

  protected async moveAll(status: BidStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).includes(status),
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
}
