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
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'working', label: 'Being worked on' },
  { status: 'resolved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'facilities/building-incidents',
    label: 'Building incidents',
    hint: 'What happened, newest first.',
  },
  {
    path: 'facilities/building-incidents/report-an-incident',
    label: 'Report an incident',
    hint: 'Say what happened while the details are clear.',
  },
  {
    path: 'facilities/building-incidents/record-a-follow-up',
    label: 'Record a follow-up',
    hint: 'Note what was done afterwards.',
  },
];

/** Where trouble repeats. */
@Component({
  selector: 'facilities-incident-trends-page',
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
  templateUrl: './incident-trends-page.html',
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
export class IncidentTrendsPage {
  private readonly store = inject(BuildingIncidentsStore);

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
      title: 'Incident trends',
      description: 'Where trouble repeats.',
      isPrivate: true,
    }));
  }
}
