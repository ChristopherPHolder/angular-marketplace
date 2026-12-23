import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PaymentRow } from '@marketplace/entities/payment/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'In progress' },
  { status: 'authorized', label: 'Reserved' },
  { status: 'paid', label: 'Paid' },
  { status: 'partly-refunded', label: 'Partly refunded' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/local-payments',
    label: 'Payment methods by country',
    hint: 'What each country can use.',
  },
  {
    path: 'cross-border/local-payments/enable-a-payment-method',
    label: 'Enable a payment method',
    hint: 'Offer what people there trust.',
  },
  {
    path: 'cross-border/local-payments/set-method-order',
    label: 'Set method order',
    hint: 'The familiar one first.',
  },
];

/** Which methods go through, and which fail. */
@Component({
  selector: 'cross-border-method-acceptance-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PaymentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './method-acceptance-page.html',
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
export class MethodAcceptancePage {
  private readonly store = inject(LocalPaymentsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    authorized: this.store.count({ status: 'authorized' }),
    paid: this.store.count({ status: 'paid' }),
    'partly-refunded': this.store.count({ status: 'partly-refunded' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Method acceptance',
      description: 'Which methods go through, and which fail.',
      isPrivate: true,
    }));
  }
}
