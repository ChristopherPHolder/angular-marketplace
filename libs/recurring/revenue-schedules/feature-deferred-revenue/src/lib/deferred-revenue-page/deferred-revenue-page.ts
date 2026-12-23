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
import { LedgerEntryRow } from '@marketplace/entities/ledger-entry/ui';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'posted', label: 'Posted' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/revenue-schedules',
    label: 'Revenue schedules',
    hint: 'Subscriptions with revenue spread over time.',
  },
  {
    path: 'recurring/revenue-schedules/adjust-a-schedule',
    label: 'Adjust a schedule',
    hint: 'Change how the rest is spread.',
  },
  {
    path: 'recurring/revenue-schedules/close-a-revenue-month',
    label: 'Close a revenue month',
    hint: 'Lock entries once they are checked.',
  },
];

/** Money received that is not yet earned. */
@Component({
  selector: 'recurring-deferred-revenue-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LedgerEntryRow,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './deferred-revenue-page.html',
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
export class DeferredRevenuePage {
  private readonly store = inject(RevenueSchedulesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    posted: this.store.count({ status: 'posted' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Deferred revenue',
      description: 'Money received that is not yet earned.',
      isPrivate: true,
    }));
  }
}
