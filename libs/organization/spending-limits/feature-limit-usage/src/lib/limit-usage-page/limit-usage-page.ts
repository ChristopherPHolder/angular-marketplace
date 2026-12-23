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
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'active', label: 'In use' },
  { status: 'closed', label: 'Closed' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/spending-limits',
    label: 'Spending limits',
    hint: 'Limits by person and team, with what is used.',
  },
  {
    path: 'organization/spending-limits/set-a-spending-limit',
    label: 'Set a spending limit',
    hint: 'Put a ceiling on a person or team.',
  },
  {
    path: 'organization/spending-limits/request-a-higher-limit',
    label: 'Request a higher limit',
    hint: 'Ask for more room, and say why.',
  },
];

/** How close limits are to being used up. */
@Component({
  selector: 'organization-limit-usage-page',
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
  templateUrl: './limit-usage-page.html',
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
export class LimitUsagePage {
  private readonly store = inject(SpendingLimitsStore);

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
      title: 'Limit usage',
      description: 'How close limits are to being used up.',
      isPrivate: true,
    }));
  }
}
