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
import {
  BOOKING_KIND_OPTIONS,
  BOOKING_STATUSES,
} from '@marketplace/entities/booking/model';
import { BookingWays } from '@marketplace/entities/booking/ui';
import { WebinarsStore } from '@marketplace/learning/webinars/data-access';
import { WebinarsPageTable } from '../webinars-page-table/webinars-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-startsAt', label: 'Newest first' },
  { value: '-people', label: 'People: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BOOKING_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: BOOKING_KIND_OPTIONS },
];

/** What is coming up, and where you have a seat. */
@Component({
  selector: 'learning-webinars-page',
  imports: [
    BookingWays,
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
    WebinarsPageTable,
  ],
  templateUrl: './webinars-page.html',
})
export class WebinarsPage {
  private readonly store = inject(WebinarsStore);

  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status', 'kind'],
  });
  protected readonly bookings = this.store.bookings(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Webinars',
      description: 'What is coming up, and where you have a seat.',
      isPrivate: true,
    }));
  }
}
