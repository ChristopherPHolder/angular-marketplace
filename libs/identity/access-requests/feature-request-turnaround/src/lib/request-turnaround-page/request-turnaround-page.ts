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
import { TaskRow } from '@marketplace/entities/task/ui';
import { AccessRequestsStore } from '@marketplace/identity/access-requests/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'doing', label: 'In progress' },
  { status: 'waiting', label: 'Waiting' },
  { status: 'done', label: 'Done' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/access-requests',
    label: 'Access requests',
    hint: 'Requests waiting and decided.',
  },
  {
    path: 'identity/access-requests/ask-for-access',
    label: 'Ask for access',
    hint: 'Say what you need and for how long.',
  },
  {
    path: 'identity/access-requests/approve-access',
    label: 'Approve access',
    hint: 'Grant the least that does the job.',
  },
];

/** How long people wait for access. */
@Component({
  selector: 'identity-request-turnaround-page',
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
    TaskRow,
    TextPipe,
  ],
  templateUrl: './request-turnaround-page.html',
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
export class RequestTurnaroundPage {
  private readonly store = inject(AccessRequestsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    doing: this.store.count({ status: 'doing' }),
    waiting: this.store.count({ status: 'waiting' }),
    done: this.store.count({ status: 'done' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Request turnaround',
      description: 'How long people wait for access.',
      isPrivate: true,
    }));
  }
}
