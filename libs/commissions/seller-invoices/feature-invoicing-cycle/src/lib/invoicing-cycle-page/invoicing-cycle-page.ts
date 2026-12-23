import { Component, inject } from '@angular/core';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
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

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'open', label: 'Open' },
  { status: 'overdue', label: 'Overdue' },
  { status: 'paid', label: 'Paid' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/seller-invoices',
    label: 'Seller invoices',
    hint: 'Invoices to sellers and their state.',
  },
  {
    path: 'commissions/seller-invoices/issue-a-manual-invoice',
    label: 'Issue a manual invoice',
    hint: "For charges the monthly run doesn't know about.",
  },
  {
    path: 'commissions/seller-invoices/credit-a-seller',
    label: 'Credit a seller',
    hint: 'Correct an invoice the proper way, with a credit note.',
  },
];

/** How far this month's run is, and what failed. */
@Component({
  selector: 'commissions-invoicing-cycle-page',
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
  templateUrl: './invoicing-cycle-page.html',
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
export class InvoicingCyclePage {
  private readonly store = inject(SellerInvoicesStore);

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
      title: 'Invoicing cycle',
      description: 'How far this month’s run is, and what failed.',
      isPrivate: true,
    }));
  }
}
