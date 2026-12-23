import { Component, inject } from '@angular/core';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { GoalRow } from '@marketplace/entities/goal/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'on-track', label: 'On track' },
  { status: 'at-risk', label: 'At risk' },
  { status: 'reached', label: 'Reached' },
  { status: 'dropped', label: 'Dropped' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'commissions/revenue-planning',
    label: 'Revenue scenarios',
    hint: 'Targets and the assumptions behind them.',
  },
  {
    path: 'commissions/revenue-planning/model-a-scenario',
    label: 'Model a scenario',
    hint: 'Turn a few knobs and see the year.',
  },
  {
    path: 'commissions/revenue-planning/set-revenue-targets',
    label: 'Set revenue targets',
    hint: 'A number, a date and somebody who owns it.',
  },
];

/** Where the year ends if nothing changes. */
@Component({
  selector: 'commissions-revenue-forecast-page',
  imports: [
    EmptyState,
    ErrorMessage,
    GoalRow,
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
  templateUrl: './revenue-forecast-page.html',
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
export class RevenueForecastPage {
  private readonly store = inject(RevenuePlanningStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    'on-track': this.store.count({ status: 'on-track' }),
    'at-risk': this.store.count({ status: 'at-risk' }),
    reached: this.store.count({ status: 'reached' }),
    dropped: this.store.count({ status: 'dropped' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Revenue forecast',
      description: 'Where the year ends if nothing changes.',
      isPrivate: true,
    }));
  }
}
