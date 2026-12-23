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
import { DealerFinanceStore } from '@marketplace/wholesale/dealer-finance/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'overdue', label: 'Overdue' },
  { status: 'paid', label: 'Paid' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/dealer-finance',
    label: 'Dealer accounts',
    hint: 'Open and overdue invoices of every dealer.',
  },
  {
    path: 'wholesale/dealer-finance/request-a-credit-extension',
    label: 'Request a credit extension',
    hint: 'Say how much more room you need and for how long.',
  },
  {
    path: 'wholesale/dealer-finance/record-a-dealer-payment',
    label: 'Record a dealer payment',
    hint: 'For money that came in outside the usual way.',
  },
];

/** What is overdue, sorted by how long. */
@Component({
  selector: 'wholesale-receivable-ageing-page',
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
  templateUrl: './receivable-ageing-page.html',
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
export class ReceivableAgeingPage {
  private readonly store = inject(DealerFinanceStore);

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
      title: 'Receivable ageing',
      description: 'What is overdue, sorted by how long.',
      isPrivate: true,
    }));
  }
}
