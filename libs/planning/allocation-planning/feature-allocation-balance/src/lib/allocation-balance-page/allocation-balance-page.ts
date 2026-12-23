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
import { AllocationPlanningStore } from '@marketplace/planning/allocation-planning/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'available', label: 'Available' },
  { status: 'checking', label: 'Being checked' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'written-off', label: 'Written off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/allocation-planning',
    label: 'Store allocations',
    hint: 'What each shop holds.',
  },
  {
    path: 'planning/allocation-planning/plan-a-store-allocation',
    label: 'Plan a store allocation',
    hint: 'Split a delivery between shops.',
  },
  {
    path: 'planning/allocation-planning/transfer-between-stores',
    label: 'Transfer between stores',
    hint: 'Send goods from a shop with too much.',
  },
];

/** Where stock is piling up and where it is short. */
@Component({
  selector: 'planning-allocation-balance-page',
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
  templateUrl: './allocation-balance-page.html',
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
export class AllocationBalancePage {
  private readonly store = inject(AllocationPlanningStore);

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
      title: 'Allocation balance',
      description: 'Where stock is piling up and where it is short.',
      isPrivate: true,
    }));
  }
}
