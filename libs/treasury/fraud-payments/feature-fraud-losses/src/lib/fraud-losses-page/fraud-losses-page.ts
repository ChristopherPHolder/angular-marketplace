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
import { AbuseReportRow } from '@marketplace/entities/abuse-report/ui';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'investigating', label: 'Being looked at' },
  { status: 'action-taken', label: 'Acted on' },
  { status: 'dismissed', label: 'Nothing found' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'treasury/fraud-payments',
    label: 'Flagged payments',
    hint: 'Reports of suspect payments.',
  },
  {
    path: 'treasury/fraud-payments/review-a-payment',
    label: 'Review a payment',
    hint: 'Decide whether a flagged payment is honest.',
  },
  {
    path: 'treasury/fraud-payments/write-a-payment-rule',
    label: 'Write a payment rule',
    hint: 'Flag or block payments that match a pattern.',
  },
];

/** What fraud has cost. */
@Component({
  selector: 'treasury-fraud-losses-page',
  imports: [
    AbuseReportRow,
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
    TextPipe,
  ],
  templateUrl: './fraud-losses-page.html',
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
export class FraudLossesPage {
  private readonly store = inject(FraudPaymentsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    investigating: this.store.count({ status: 'investigating' }),
    'action-taken': this.store.count({ status: 'action-taken' }),
    dismissed: this.store.count({ status: 'dismissed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fraud losses',
      description: 'What fraud has cost.',
      isPrivate: true,
    }));
  }
}
