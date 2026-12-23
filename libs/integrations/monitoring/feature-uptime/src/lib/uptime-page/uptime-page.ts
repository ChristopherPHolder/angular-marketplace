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
import { IncidentRow } from '@marketplace/entities/incident/ui';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'working', label: 'Being worked on' },
  { status: 'resolved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/monitoring',
    label: 'Integration alerts',
    hint: 'Problems happening and recently solved.',
  },
  {
    path: 'integrations/monitoring/create-an-alert',
    label: 'Create an alert',
    hint: 'Hear of trouble before the customers do.',
  },
  {
    path: 'integrations/monitoring/silence-an-alert',
    label: 'Silence an alert',
    hint: 'For planned work, not for wishing problems away.',
  },
];

/** How available each connection was. */
@Component({
  selector: 'integrations-uptime-page',
  imports: [
    EmptyState,
    ErrorMessage,
    IncidentRow,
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
  templateUrl: './uptime-page.html',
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
export class UptimePage {
  private readonly store = inject(MonitoringStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    working: this.store.count({ status: 'working' }),
    resolved: this.store.count({ status: 'resolved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Uptime',
      description: 'How available each connection was.',
      isPrivate: true,
    }));
  }
}
