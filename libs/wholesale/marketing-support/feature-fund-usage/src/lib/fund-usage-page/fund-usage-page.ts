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
import { BudgetRow } from '@marketplace/entities/budget/ui';
import { MarketingSupportStore } from '@marketplace/wholesale/marketing-support/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'active', label: 'In use' },
  { status: 'closed', label: 'Closed' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/marketing-support',
    label: 'Co-marketing funds',
    hint: 'What each dealer may spend and what is used up.',
  },
  {
    path: 'wholesale/marketing-support/claim-marketing-funds',
    label: 'Claim marketing funds',
    hint: 'Show what you ran, and we pay our share.',
  },
  {
    path: 'wholesale/marketing-support/share-dealer-materials',
    label: 'Share dealer materials',
    hint: 'Send out pictures and texts so every shop shows the same.',
  },
];

/** How much of the funds is used, and what it brought. */
@Component({
  selector: 'wholesale-fund-usage-page',
  imports: [
    BudgetRow,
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
  templateUrl: './fund-usage-page.html',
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
export class FundUsagePage {
  private readonly store = inject(MarketingSupportStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    active: this.store.count({ status: 'active' }),
    closed: this.store.count({ status: 'closed' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fund usage',
      description: 'How much of the funds is used, and what it brought.',
      isPrivate: true,
    }));
  }
}
