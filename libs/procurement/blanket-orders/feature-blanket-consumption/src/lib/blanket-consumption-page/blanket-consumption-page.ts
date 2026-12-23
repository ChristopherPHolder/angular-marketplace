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
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'placed', label: 'Ordered' },
  { status: 'paid', label: 'Paid' },
  { status: 'preparing', label: 'Being prepared' },
  { status: 'ready', label: 'Ready for pickup' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/blanket-orders',
    label: 'Blanket orders',
    hint: 'Standing agreements, how much is used and how long they run.',
  },
  {
    path: 'procurement/blanket-orders/set-up-a-blanket-order',
    label: 'Set up a blanket order',
    hint: 'Agree the total once and take it in parts.',
  },
  {
    path: 'procurement/blanket-orders/call-off-a-quantity',
    label: 'Call off a quantity',
    hint: 'Take a part of what was agreed.',
  },
];

/** How fast each agreement is used up. */
@Component({
  selector: 'procurement-blanket-consumption-page',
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
  templateUrl: './blanket-consumption-page.html',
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
export class BlanketConsumptionPage {
  private readonly store = inject(BlanketOrdersStore);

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
      title: 'Blanket consumption',
      description: 'How fast each agreement is used up.',
      isPrivate: true,
    }));
  }
}
