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
import { HomeStore } from '@marketplace/sustainability/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'on-track', label: 'On track' },
  { status: 'at-risk', label: 'At risk' },
  { status: 'reached', label: 'Reached' },
  { status: 'dropped', label: 'Dropped' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sustainability/home',
    label: 'Sustainability initiatives',
    hint: 'Initiatives and their goals.',
  },
  {
    path: 'sustainability/home/start-an-initiative',
    label: 'Start an initiative',
    hint: 'Name what you want to reduce, and by when.',
  },
  {
    path: 'sustainability/home/report-progress',
    label: 'Report progress',
    hint: 'Say how far an initiative has come.',
  },
];

/** The footprint this year against the goal. */
@Component({
  selector: 'sustainability-footprint-overview-page',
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
  templateUrl: './footprint-overview-page.html',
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
export class FootprintOverviewPage {
  private readonly store = inject(HomeStore);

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
      title: 'Footprint overview',
      description: 'The footprint this year against the goal.',
      isPrivate: true,
    }));
  }
}
