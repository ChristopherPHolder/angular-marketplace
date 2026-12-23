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
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  TICKET_STATUSES,
} from '@marketplace/entities/ticket/model';
import { TicketWays } from '@marketplace/entities/ticket/ui';
import { ResaleStore } from '@marketplace/venues/resale/data-access';
import { TicketsForResalePageTable } from '../tickets-for-resale-page-table/tickets-for-resale-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-bookedAt', label: 'Newest first' },
  { value: 'bookedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: TICKET_STATUSES, isMain: true },
  { name: 'channel', label: 'Sold', options: TICKET_CHANNEL_OPTIONS },
  { name: 'paidWith', label: 'Paid with', options: TICKET_PAID_WITH_OPTIONS },
];

/** From people who can’t come. Never more than the limit of the event. */
@Component({
  selector: 'venues-tickets-for-resale-page',
  imports: [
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
    TicketWays,
    TicketsForResalePageTable,
  ],
  templateUrl: './tickets-for-resale-page.html',
})
export class TicketsForResalePage {
  private readonly store = inject(ResaleStore);

  protected readonly address = injectListAddress({
    sort: '-bookedAt',
    filters: ['status', 'channel', 'paidWith'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Tickets for resale',
      description:
        'From people who can’t come. Never more than the limit of the event.',
      isPrivate: true,
    }));
  }
}
