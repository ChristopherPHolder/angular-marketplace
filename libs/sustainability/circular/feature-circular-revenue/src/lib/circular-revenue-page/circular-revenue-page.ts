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
import { CircularStore } from '@marketplace/sustainability/circular/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'placed', label: 'Ordered' },
  { status: 'paid', label: 'Paid' },
  { status: 'preparing', label: 'Being prepared' },
  { status: 'ready', label: 'Ready for pickup' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sustainability/circular',
    label: 'Trade-in offers',
    hint: 'Trade-ins and the orders that came of them.',
  },
  {
    path: 'sustainability/circular/make-a-trade-in-offer',
    label: 'Make a trade-in offer',
    hint: 'Put a price on something a customer wants to give back.',
  },
  {
    path: 'sustainability/circular/accept-a-traded-item',
    label: 'Accept a traded item',
    hint: 'Check what arrived and give the credit.',
  },
];

/** Money made from goods on their second life. */
@Component({
  selector: 'sustainability-circular-revenue-page',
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
  templateUrl: './circular-revenue-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class CircularRevenuePage {
  private readonly store = inject(CircularStore);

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
      title: 'Circular revenue',
      description: 'Money made from goods on their second life.',
      isPrivate: true,
    }));
  }
}
