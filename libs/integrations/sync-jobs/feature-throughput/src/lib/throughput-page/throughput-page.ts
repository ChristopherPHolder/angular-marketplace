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
import { SyncRunRow } from '@marketplace/entities/sync-run/ui';
import { SyncJobsStore } from '@marketplace/integrations/sync-jobs/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'running', label: 'Running' },
  { status: 'succeeded', label: 'Succeeded' },
  { status: 'failed', label: 'Failed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/sync-jobs',
    label: 'Sync runs',
    hint: 'What ran, what runs and what failed.',
  },
  {
    path: 'integrations/sync-jobs/schedule-a-sync',
    label: 'Schedule a sync',
    hint: 'Choose what moves and how often.',
  },
  {
    path: 'integrations/sync-jobs/replay-a-run',
    label: 'Replay a run',
    hint: 'After a fix, send the same data once more.',
  },
];

/** Records per hour, and where it slows. */
@Component({
  selector: 'integrations-throughput-page',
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
    SyncRunRow,
    TextPipe,
  ],
  templateUrl: './throughput-page.html',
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
export class ThroughputPage {
  private readonly store = inject(SyncJobsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    running: this.store.count({ status: 'running' }),
    succeeded: this.store.count({ status: 'succeeded' }),
    failed: this.store.count({ status: 'failed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Throughput',
      description: 'Records per hour, and where it slows.',
      isPrivate: true,
    }));
  }
}
