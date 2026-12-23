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
import { TimeEntryRow } from '@marketplace/entities/time-entry/ui';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'running', label: 'Running' },
  { status: 'recorded', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'rejected', label: 'Sent back' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'projects/time-on-projects',
    label: 'Project hours',
    hint: 'Entries by person and project.',
  },
  {
    path: 'projects/time-on-projects/log-project-hours',
    label: 'Log project hours',
    hint: 'Note your time while you still remember it.',
  },
  {
    path: 'projects/time-on-projects/approve-project-hours',
    label: 'Approve project hours',
    hint: 'Check a week of entries before it is billed.',
  },
];

/** Where the time went this month. */
@Component({
  selector: 'projects-hours-by-project-page',
  imports: [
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
    TimeEntryRow,
  ],
  templateUrl: './hours-by-project-page.html',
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
export class HoursByProjectPage {
  private readonly store = inject(TimeOnProjectsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    running: this.store.count({ status: 'running' }),
    recorded: this.store.count({ status: 'recorded' }),
    approved: this.store.count({ status: 'approved' }),
    rejected: this.store.count({ status: 'rejected' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Hours by project',
      description: 'Where the time went this month.',
      isPrivate: true,
    }));
  }
}
