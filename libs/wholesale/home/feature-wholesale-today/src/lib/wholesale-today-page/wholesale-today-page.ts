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
import { HomeStore } from '@marketplace/wholesale/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'placed', label: 'Ordered' },
  { status: 'paid', label: 'Paid' },
  { status: 'preparing', label: 'Being prepared' },
  { status: 'ready', label: 'Ready for pickup' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/home',
    label: 'Wholesale orders',
    hint: 'Every order from a dealer, with what is paid and what waits.',
  },
  {
    path: 'wholesale/home/key-in-a-wholesale-order',
    label: 'Key in a wholesale order',
    hint: 'For orders that arrive by phone or at a fair.',
  },
  {
    path: 'wholesale/home/release-held-orders',
    label: 'Release held orders',
    hint: 'Orders stopped for credit or missing data move on once somebody takes responsibility.',
  },
];

/** What came in, what ships and what is stuck. */
@Component({
  selector: 'wholesale-wholesale-today-page',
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
  templateUrl: './wholesale-today-page.html',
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
export class WholesaleTodayPage {
  private readonly store = inject(HomeStore);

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
      title: 'Wholesale today',
      description: 'What came in, what ships and what is stuck.',
      isPrivate: true,
    }));
  }
}
