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
import { OfferStatus } from '@marketplace/entities/offer/model';
import { OfferSkeleton } from '@marketplace/entities/offer/ui';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { MyOffersPageBulkActions } from '../my-offers-page-bulk-actions/my-offers-page-bulk-actions';
import { MyOffersPageFilterBar } from '../my-offers-page-filter-bar/my-offers-page-filter-bar';
import { MyOffersPageTable } from '../my-offers-page-table/my-offers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-madeAt', label: 'Newest first' },
  { value: 'madeAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];

/** The offers you made, and what came back. */
@Component({
  selector: 'purchase-my-offers-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    MyOffersPageBulkActions,
    MyOffersPageFilterBar,
    MyOffersPageTable,
    OfferSkeleton,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-offers-page.html',
})
export class MyOffersPage {
  private readonly store = inject(OffersStore);

  protected readonly address = injectListAddress({
    sort: '-madeAt',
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
      title: 'My offers',
      description: 'The offers you made, and what came back.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: OfferStatus): Promise<void> {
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
