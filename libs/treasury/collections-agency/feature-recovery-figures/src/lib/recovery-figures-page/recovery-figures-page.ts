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
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'overdue', label: 'Overdue' },
  { status: 'paid', label: 'Paid' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'treasury/collections-agency',
    label: 'Collection cases',
    hint: 'Invoices in collection.',
  },
  {
    path: 'treasury/collections-agency/hand-over-a-debt',
    label: 'Hand over a debt',
    hint: 'Give up chasing alone and ask a collector.',
  },
  {
    path: 'treasury/collections-agency/record-a-repayment-plan',
    label: 'Record a repayment plan',
    hint: 'Note agreed instalments.',
  },
];

/** How much comes back. */
@Component({
  selector: 'treasury-recovery-figures-page',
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
  templateUrl: './recovery-figures-page.html',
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
export class RecoveryFiguresPage {
  private readonly store = inject(CollectionsAgencyStore);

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
      title: 'Recovery figures',
      description: 'How much comes back.',
      isPrivate: true,
    }));
  }
}
