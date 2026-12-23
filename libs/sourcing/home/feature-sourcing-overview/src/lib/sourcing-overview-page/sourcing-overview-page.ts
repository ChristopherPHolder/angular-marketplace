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
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { HomeStore } from '@marketplace/sourcing/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'requested', label: 'Requested' },
  { status: 'offered', label: 'Offered' },
  { status: 'accepted', label: 'Accepted' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sourcing/home',
    label: 'Sourcing events',
    hint: 'Every running and planned event, with its closing date.',
  },
  {
    path: 'sourcing/home/start-a-sourcing-event',
    label: 'Start a sourcing event',
    hint: 'Set up a round in which suppliers answer the same question.',
  },
  {
    path: 'sourcing/home/clone-a-sourcing-event',
    label: 'Clone a sourcing event',
    hint: 'Reuse the questions and suppliers from an earlier round.',
  },
];

/** How busy sourcing is, and what it has delivered. */
@Component({
  selector: 'sourcing-sourcing-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    QuoteRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './sourcing-overview-page.html',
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
export class SourcingOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    requested: this.store.count({ status: 'requested' }),
    offered: this.store.count({ status: 'offered' }),
    accepted: this.store.count({ status: 'accepted' }),
    declined: this.store.count({ status: 'declined' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Sourcing overview',
      description: 'How busy sourcing is, and what it has delivered.',
      isPrivate: true,
    }));
  }
}
