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
import { OrderStatus } from '@marketplace/entities/order/model';
import { OrderSkeleton } from '@marketplace/entities/order/ui';
import { SubscriptionsStore } from '@marketplace/purchase/subscriptions/data-access';
import { SubscriptionsPageBulkActions } from '../subscriptions-page-bulk-actions/subscriptions-page-bulk-actions';
import { SubscriptionsPageFilterBar } from '../subscriptions-page-filter-bar/subscriptions-page-filter-bar';
import { SubscriptionsPageTable } from '../subscriptions-page-table/subscriptions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: 'subtotal', label: 'Cheapest first' },
];

/** What comes by itself, and when the next one is due. */
@Component({
  selector: 'purchase-subscriptions-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    OrderSkeleton,
    PageHeading,
    PageLayout,
    Slot,
    SubscriptionsPageBulkActions,
    SubscriptionsPageFilterBar,
    SubscriptionsPageTable,
    TextPipe,
  ],
  templateUrl: './subscriptions-page.html',
})
export class SubscriptionsPage {
  private readonly store = inject(SubscriptionsStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status', 'deliveryMode'],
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
      title: 'Subscriptions',
      description: 'What comes by itself, and when the next one is due.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: OrderStatus): Promise<void> {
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
