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
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'working', label: 'Being worked on' },
  { status: 'resolved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/problem-records',
    label: 'Known problems',
    hint: 'Faults under watch, and their workarounds.',
  },
  {
    path: 'helpdesk/problem-records/record-a-known-problem',
    label: 'Record a known problem',
    hint: 'Write it down once, so every agent answers the same.',
  },
  {
    path: 'helpdesk/problem-records/link-tickets-to-a-problem',
    label: 'Link tickets to a problem',
    hint: 'Tie tickets to their fault, and answer them together.',
  },
];

/** How many customers each fault touches. */
@Component({
  selector: 'helpdesk-problem-impact-page',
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
  templateUrl: './problem-impact-page.html',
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
export class ProblemImpactPage {
  private readonly store = inject(ProblemRecordsStore);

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
      title: 'Problem impact',
      description: 'How many customers each fault touches.',
      isPrivate: true,
    }));
  }
}
