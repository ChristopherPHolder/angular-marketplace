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
import { CaseRow } from '@marketplace/entities/case/ui';
import { HomeStore } from '@marketplace/helpdesk/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'new', label: 'New' },
  { status: 'open', label: 'In progress' },
  { status: 'waiting', label: 'Waiting for an answer' },
  { status: 'solved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/home',
    label: 'Ticket queue',
    hint: 'Tickets that wait for an answer, most urgent first.',
  },
  {
    path: 'helpdesk/home/log-a-ticket',
    label: 'Log a ticket',
    hint: 'Write down a request that came by phone or in person.',
  },
  {
    path: 'helpdesk/home/change-tickets-in-bulk',
    label: 'Change tickets in bulk',
    hint: 'Move many tickets at once after an outage or a campaign.',
  },
];

/** How the desk stands this morning. */
@Component({
  selector: 'helpdesk-desk-today-page',
  imports: [
    CaseRow,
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
  templateUrl: './desk-today-page.html',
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
export class DeskTodayPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    new: this.store.count({ status: 'new' }),
    open: this.store.count({ status: 'open' }),
    waiting: this.store.count({ status: 'waiting' }),
    solved: this.store.count({ status: 'solved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Desk today',
      description: 'How the desk stands this morning.',
      isPrivate: true,
    }));
  }
}
