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
import { BookingStatus } from '@marketplace/entities/booking/model';
import { BookingSkeleton } from '@marketplace/entities/booking/ui';
import { ReservationsStore } from '@marketplace/purchase/reservations/data-access';
import { MyReservationsPageBulkActions } from '../my-reservations-page-bulk-actions/my-reservations-page-bulk-actions';
import { MyReservationsPageFilterBar } from '../my-reservations-page-filter-bar/my-reservations-page-filter-bar';
import { MyReservationsPageTable } from '../my-reservations-page-table/my-reservations-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-people', label: 'People: highest first' },
];

/** What is held for you, and until when. */
@Component({
  selector: 'purchase-my-reservations-page',
  imports: [
    Alert,
    BookingSkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    MyReservationsPageBulkActions,
    MyReservationsPageFilterBar,
    MyReservationsPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-reservations-page.html',
})
export class MyReservationsPage {
  private readonly store = inject(ReservationsStore);

  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status'],
    always: { kind: 'reservation' },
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
      title: 'My reservations',
      description: 'What is held for you, and until when.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: BookingStatus): Promise<void> {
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
