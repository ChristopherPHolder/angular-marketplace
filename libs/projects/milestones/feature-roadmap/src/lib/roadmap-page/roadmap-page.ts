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
import { MilestonesStore } from '@marketplace/projects/milestones/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'on-track', label: 'On track' },
  { status: 'at-risk', label: 'At risk' },
  { status: 'reached', label: 'Reached' },
  { status: 'dropped', label: 'Dropped' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'projects/milestones',
    label: 'Milestones',
    hint: 'Upcoming milestones, soonest first.',
  },
  {
    path: 'projects/milestones/plan-a-milestone',
    label: 'Plan a milestone',
    hint: 'Name a date and what will be finished by it.',
  },
  {
    path: 'projects/milestones/move-a-milestone',
    label: 'Move a milestone',
    hint: 'Change a date openly, and say why.',
  },
];

/** The milestones of all projects on one line. */
@Component({
  selector: 'projects-roadmap-page',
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
  templateUrl: './roadmap-page.html',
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
export class RoadmapPage {
  private readonly store = inject(MilestonesStore);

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
      title: 'Roadmap',
      description: 'The milestones of all projects on one line.',
      isPrivate: true,
    }));
  }
}
