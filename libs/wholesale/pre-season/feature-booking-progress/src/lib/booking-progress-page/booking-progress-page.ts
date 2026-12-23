import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { OrderRow } from '@marketplace/entities/order/ui';
import { PreSeasonStore } from '@marketplace/wholesale/pre-season/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'placed', label: 'Ordered' },
  { status: 'paid', label: 'Paid' },
  { status: 'preparing', label: 'Being prepared' },
  { status: 'ready', label: 'Ready for pickup' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/pre-season',
    label: 'Season orders',
    hint: 'What dealers committed to for the coming season.',
  },
  {
    path: 'wholesale/pre-season/book-a-season-order',
    label: 'Book a season order',
    hint: 'Order early and be served first.',
  },
  {
    path: 'wholesale/pre-season/amend-before-cut-off',
    label: 'Amend before cut-off',
    hint: 'Quantities can move until production starts.',
  },
];

/** Booked against planned, product group by product group. */
@Component({
  selector: 'wholesale-booking-progress-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderRow,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './booking-progress-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class BookingProgressPage {
  private readonly store = inject(PreSeasonStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    placed: this.store.count({ status: 'placed' }),
    paid: this.store.count({ status: 'paid' }),
    preparing: this.store.count({ status: 'preparing' }),
    ready: this.store.count({ status: 'ready' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Booking progress',
      description: 'Booked against planned, product group by product group.',
      isPrivate: true,
    }));
  }
}
