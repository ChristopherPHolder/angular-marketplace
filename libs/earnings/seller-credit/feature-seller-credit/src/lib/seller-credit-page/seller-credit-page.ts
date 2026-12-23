import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SellerCreditStore } from '@marketplace/earnings/seller-credit/data-access';
import { PayoutCard } from '@marketplace/entities/payout/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'scheduled', label: 'Planned' },
  { status: 'held', label: 'On hold' },
  { status: 'sent', label: 'On its way' },
  { status: 'paid', label: 'Arrived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'earnings/seller-credit/credit-application',
    label: 'Credit application',
    hint: 'You see the full price before you say yes.',
  },
];

/** Buy stock now, and pay it back with your sales. */
@Component({
  selector: 'earnings-seller-credit-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PayoutCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './seller-credit-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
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
export class SellerCreditPage {
  private readonly store = inject(SellerCreditStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    scheduled: this.store.count({ status: 'scheduled' }),
    held: this.store.count({ status: 'held' }),
    sent: this.store.count({ status: 'sent' }),
    paid: this.store.count({ status: 'paid' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Seller credit',
      description: 'Buy stock now, and pay it back with your sales.',
      isPrivate: true,
    }));
  }
}
