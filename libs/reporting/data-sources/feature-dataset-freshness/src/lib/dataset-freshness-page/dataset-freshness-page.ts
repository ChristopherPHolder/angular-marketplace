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
import { SourceConnectionRow } from '@marketplace/entities/source-connection/ui';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'setup', label: 'Being set up' },
  { status: 'connected', label: 'Connected' },
  { status: 'failing', label: 'Has problems' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/data-sources',
    label: 'Report datasets',
    hint: 'Sources feeding the reports.',
  },
  {
    path: 'reporting/data-sources/add-a-dataset',
    label: 'Add a dataset',
    hint: 'Bring more data into reports.',
  },
  {
    path: 'reporting/data-sources/join-two-datasets',
    label: 'Join two datasets',
    hint: 'Combine them on a field both share.',
  },
];

/** Which data is up to date and which is stale. */
@Component({
  selector: 'reporting-dataset-freshness-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    SourceConnectionRow,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './dataset-freshness-page.html',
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
export class DatasetFreshnessPage {
  private readonly store = inject(DataSourcesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    setup: this.store.count({ status: 'setup' }),
    connected: this.store.count({ status: 'connected' }),
    failing: this.store.count({ status: 'failing' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Dataset freshness',
      description: 'Which data is up to date and which is stale.',
      isPrivate: true,
    }));
  }
}
