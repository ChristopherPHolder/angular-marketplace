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
import { BOOKING_STATUSES } from '@marketplace/entities/booking/model';
import { BookingWays } from '@marketplace/entities/booking/ui';
import { ReservationsStore } from '@marketplace/purchase/reservations/data-access';
import { MyReservationsPageTable } from '../my-reservations-page-table/my-reservations-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-people', label: 'People: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BOOKING_STATUSES, isMain: true },
];

/** What is held for you, and until when. */
@Component({
  selector: 'purchase-my-reservations-page',
  imports: [
    BookingWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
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
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My reservations',
      description: 'What is held for you, and until when.',
      isPrivate: true,
    }));
  }
}
