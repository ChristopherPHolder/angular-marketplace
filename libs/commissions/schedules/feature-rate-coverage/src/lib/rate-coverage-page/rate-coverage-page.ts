import { Component, inject } from '@angular/core';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { RateCardRow } from '@marketplace/entities/rate-card/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/schedules',
    label: 'Commission schedules',
    hint: 'The rate tables and when each applies.',
  },
  {
    path: 'commissions/schedules/create-a-commission-schedule',
    label: 'Create a commission schedule',
    hint: 'Name the table and set its terms.',
  },
  {
    path: 'commissions/schedules/simulate-a-schedule',
    label: 'Simulate a schedule',
    hint: 'See what a new table would have earned.',
  },
];

/** Categories that have a rate, and those that fall back to the default. */
@Component({
  selector: 'commissions-rate-coverage-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RateCardRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './rate-coverage-page.html',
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
export class RateCoveragePage {
  private readonly store = inject(SchedulesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Rate coverage',
      description:
        'Categories that have a rate, and those that fall back to the default.',
      isPrivate: true,
    }));
  }
}
