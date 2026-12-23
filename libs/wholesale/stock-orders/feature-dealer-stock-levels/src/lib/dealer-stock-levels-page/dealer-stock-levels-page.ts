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
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { StockOrdersStore } from '@marketplace/wholesale/stock-orders/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'available', label: 'Available' },
  { status: 'checking', label: 'Being checked' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'written-off', label: 'Written off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/stock-orders',
    label: 'Replenishment orders',
    hint: 'Stock lines that are due for a refill.',
  },
  {
    path: 'wholesale/stock-orders/set-auto-replenishment',
    label: 'Set auto replenishment',
    hint: 'Decide once, and the shelves fill themselves.',
  },
  {
    path: 'wholesale/stock-orders/upload-dealer-stock',
    label: 'Upload dealer stock',
    hint: 'Send your stock file, and we work out what you need.',
  },
];

/** How full dealers' shelves are, as far as they tell us. */
@Component({
  selector: 'wholesale-dealer-stock-levels-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './dealer-stock-levels-page.html',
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
export class DealerStockLevelsPage {
  private readonly store = inject(StockOrdersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    available: this.store.count({ status: 'available' }),
    checking: this.store.count({ status: 'checking' }),
    blocked: this.store.count({ status: 'blocked' }),
    'written-off': this.store.count({ status: 'written-off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Dealer stock levels',
      description: 'How full dealers’ shelves are, as far as they tell us.',
      isPrivate: true,
    }));
  }
}
