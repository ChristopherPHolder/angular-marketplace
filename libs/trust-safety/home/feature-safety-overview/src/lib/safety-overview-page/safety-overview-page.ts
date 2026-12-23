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
import { AbuseReportRow } from '@marketplace/entities/abuse-report/ui';
import { HomeStore } from '@marketplace/trust-safety/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'investigating', label: 'Being looked at' },
  { status: 'action-taken', label: 'Acted on' },
  { status: 'dismissed', label: 'Nothing found' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/home',
    label: 'Safety queue',
    hint: 'Open reports, the most urgent first.',
  },
  {
    path: 'trust-safety/home/open-a-safety-case',
    label: 'Open a safety case',
    hint: 'Record something you noticed yourself.',
  },
  {
    path: 'trust-safety/home/bulk-decide-reports',
    label: 'Bulk decide reports',
    hint: 'One decision for many reports of the same thing.',
  },
];

/** How long reports wait and what they are about. */
@Component({
  selector: 'trust-safety-safety-overview-page',
  imports: [
    AbuseReportRow,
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
  templateUrl: './safety-overview-page.html',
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
export class SafetyOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    investigating: this.store.count({ status: 'investigating' }),
    'action-taken': this.store.count({ status: 'action-taken' }),
    dismissed: this.store.count({ status: 'dismissed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Safety overview',
      description: 'How long reports wait and what they are about.',
      isPrivate: true,
    }));
  }
}
