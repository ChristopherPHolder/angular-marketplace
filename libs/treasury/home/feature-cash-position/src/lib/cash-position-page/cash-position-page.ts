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
import { BankTransactionRow } from '@marketplace/entities/bank-transaction/ui';
import { HomeStore } from '@marketplace/treasury/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'new', label: 'To match' },
  { status: 'matched', label: 'Matched' },
  { status: 'ignored', label: 'Set aside' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'treasury/home',
    label: 'Bank accounts',
    hint: 'Movements on our accounts.',
  },
  {
    path: 'treasury/home/open-a-bank-account',
    label: 'Open a bank account',
    hint: 'Ask for a new account at one of our banks.',
  },
  {
    path: 'treasury/home/move-money',
    label: 'Move money',
    hint: 'Shift funds between our own accounts.',
  },
];

/** What we hold today. */
@Component({
  selector: 'treasury-cash-position-page',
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
  templateUrl: './cash-position-page.html',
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
export class CashPositionPage {
  private readonly store = inject(HomeStore);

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
      title: 'Cash position',
      description: 'What we hold today.',
      isPrivate: true,
    }));
  }
}
