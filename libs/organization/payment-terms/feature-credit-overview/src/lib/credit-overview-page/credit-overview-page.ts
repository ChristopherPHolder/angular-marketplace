import { Component, computed, inject } from '@angular/core';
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
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/payment-terms',
    label: 'Payment terms',
    hint: 'Terms agreed for each account.',
  },
  {
    path: 'organization/payment-terms/request-payment-terms',
    label: 'Request payment terms',
    hint: 'Pay later instead of at checkout.',
  },
  {
    path: 'organization/payment-terms/submit-credit-documents',
    label: 'Submit credit documents',
    hint: 'Send what we need to grant credit.',
  },
];

/** What you owe, what is due and what is left. */
@Component({
  selector: 'organization-credit-overview-page',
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
  templateUrl: './credit-overview-page.html',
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
export class CreditOverviewPage {
  private readonly store = inject(PaymentTermsStore);

  protected readonly invoices = this.store.invoices(() => REQUEST);
  protected readonly total = computed(() =>
    this.invoices.hasValue() ? this.invoices.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Credit overview',
      description: 'What you owe, what is due and what is left.',
      isPrivate: true,
    }));
  }
}
