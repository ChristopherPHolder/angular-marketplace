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
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { InvoiceMatchingStore } from '@marketplace/procurement/invoice-matching/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'overdue', label: 'Overdue' },
  { status: 'paid', label: 'Paid' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/invoice-matching',
    label: 'Invoices to match',
    hint: 'Invoices waiting for a match, the oldest first.',
  },
  {
    path: 'procurement/invoice-matching/resolve-a-mismatch',
    label: 'Resolve a mismatch',
    hint: 'Decide what happens with the difference.',
  },
  {
    path: 'procurement/invoice-matching/set-tolerances',
    label: 'Set tolerances',
    hint: 'How far an invoice may differ and still pass.',
  },
];

/** How many invoices pass without anybody touching them. */
@Component({
  selector: 'procurement-matching-rate-page',
  imports: [
    EmptyState,
    ErrorMessage,
    InvoiceRow,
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
  templateUrl: './matching-rate-page.html',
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
export class MatchingRatePage {
  private readonly store = inject(InvoiceMatchingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    open: this.store.count({ status: 'open' }),
    overdue: this.store.count({ status: 'overdue' }),
    paid: this.store.count({ status: 'paid' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Matching rate',
      description: 'How many invoices pass without anybody touching them.',
      isPrivate: true,
    }));
  }
}
