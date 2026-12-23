import { Component, inject } from '@angular/core';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { BankTransactionRow } from '@marketplace/entities/bank-transaction/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'new', label: 'To match' },
  { status: 'matched', label: 'Matched' },
  { status: 'ignored', label: 'Set aside' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/reconciliation',
    label: 'Provider transactions',
    hint: 'Every line from banks and payment providers.',
  },
  {
    path: 'commissions/reconciliation/match-by-hand',
    label: 'Match by hand',
    hint: 'When the reference is mangled, you decide.',
  },
  {
    path: 'commissions/reconciliation/import-a-settlement-file',
    label: 'Import a settlement file',
    hint: "Bring in the provider's daily file when it didn't arrive by itself.",
  },
];

/** What arrived or left that nobody can explain yet. */
@Component({
  selector: 'commissions-unmatched-money-page',
  imports: [
    BankTransactionRow,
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
  templateUrl: './unmatched-money-page.html',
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
export class UnmatchedMoneyPage {
  private readonly store = inject(ReconciliationStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    new: this.store.count({ status: 'new' }),
    matched: this.store.count({ status: 'matched' }),
    ignored: this.store.count({ status: 'ignored' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Unmatched money',
      description: 'What arrived or left that nobody can explain yet.',
      isPrivate: true,
    }));
  }
}
