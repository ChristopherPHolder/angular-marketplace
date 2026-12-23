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
import { GoalRow } from '@marketplace/entities/goal/ui';
import { TargetsStore } from '@marketplace/reporting/targets/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'on-track', label: 'On track' },
  { status: 'at-risk', label: 'At risk' },
  { status: 'reached', label: 'Reached' },
  { status: 'dropped', label: 'Dropped' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/targets',
    label: 'Targets',
    hint: 'Every target and how close it is.',
  },
  {
    path: 'reporting/targets/set-a-target',
    label: 'Set a target',
    hint: 'Pick a figure, a number and a date.',
  },
  {
    path: 'reporting/targets/revise-a-target',
    label: 'Revise a target',
    hint: 'Change it openly, not quietly.',
  },
];

/** On track, close and behind. */
@Component({
  selector: 'reporting-target-progress-page',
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
  templateUrl: './target-progress-page.html',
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
export class TargetProgressPage {
  private readonly store = inject(TargetsStore);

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
      title: 'Target progress',
      description: 'On track, close and behind.',
      isPrivate: true,
    }));
  }
}
