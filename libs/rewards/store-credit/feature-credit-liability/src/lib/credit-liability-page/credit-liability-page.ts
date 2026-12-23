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
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'posted', label: 'Posted' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/store-credit',
    label: 'Credit balances',
    hint: 'Entries that add to or spend credit.',
  },
  {
    path: 'rewards/store-credit/issue-store-credit',
    label: 'Issue store credit',
    hint: 'Give money back without sending it away.',
  },
  {
    path: 'rewards/store-credit/merge-balances',
    label: 'Merge balances',
    hint: 'For somebody who ended up with two accounts.',
  },
];

/** What the market still owes in credit, by age. */
@Component({
  selector: 'rewards-credit-liability-page',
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
  templateUrl: './credit-liability-page.html',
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
export class CreditLiabilityPage {
  private readonly store = inject(StoreCreditStore);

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
      title: 'Credit liability',
      description: 'What the market still owes in credit, by age.',
      isPrivate: true,
    }));
  }
}
