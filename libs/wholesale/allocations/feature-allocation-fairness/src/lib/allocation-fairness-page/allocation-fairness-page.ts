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
import { AllocationsStore } from '@marketplace/wholesale/allocations/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'available', label: 'Available' },
  { status: 'checking', label: 'Being checked' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'written-off', label: 'Written off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/allocations',
    label: 'Allocations',
    hint: 'Scarce stock and the share held for each dealer.',
  },
  {
    path: 'wholesale/allocations/allocate-scarce-stock',
    label: 'Allocate scarce stock',
    hint: 'Split what is there before the orders take it all.',
  },
  {
    path: 'wholesale/allocations/release-unused-stock',
    label: 'Release unused stock',
    hint: 'Shares nobody ordered against go back into the pot.',
  },
];

/** Shares compared with sales, so nobody is forgotten. */
@Component({
  selector: 'wholesale-allocation-fairness-page',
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
  templateUrl: './allocation-fairness-page.html',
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
export class AllocationFairnessPage {
  private readonly store = inject(AllocationsStore);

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
      title: 'Allocation fairness',
      description: 'Shares compared with sales, so nobody is forgotten.',
      isPrivate: true,
    }));
  }
}
