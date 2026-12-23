import { Component, inject } from '@angular/core';
import { SpendingStore } from '@marketplace/business/spending/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CompanyRow } from '@marketplace/entities/company/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'prospect', label: 'Nothing agreed yet' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Quiet for now' },
  { status: 'ended', label: 'Ended' },
] as const;

/** What each team spent, and on what. */
@Component({
  selector: 'business-spending-report-page',
  imports: [
    CompanyRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './spending-report-page.html',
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
    section {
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
export class SpendingReportPage {
  private readonly store = inject(SpendingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    prospect: this.store.count({ status: 'prospect' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    ended: this.store.count({ status: 'ended' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Spending report',
      description: 'What each team spent, and on what.',
      isPrivate: true,
    }));
  }
}
