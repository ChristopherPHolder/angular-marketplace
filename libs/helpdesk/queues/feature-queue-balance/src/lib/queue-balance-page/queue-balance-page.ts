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
import { RoleRow } from '@marketplace/entities/role/ui';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'helpdesk/queues',
    label: 'Support queues',
    hint: 'The queues, and how much waits in each.',
  },
  {
    path: 'helpdesk/queues/create-a-queue',
    label: 'Create a queue',
    hint: 'Give a topic its own line and its own people.',
  },
  {
    path: 'helpdesk/queues/route-by-skill',
    label: 'Route by skill',
    hint: 'Send each ticket to somebody who knows the subject.',
  },
];

/** Where work piles up and where hands are free. */
@Component({
  selector: 'helpdesk-queue-balance-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RoleRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './queue-balance-page.html',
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
export class QueueBalancePage {
  private readonly store = inject(QueuesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Queue balance',
      description: 'Where work piles up and where hands are free.',
      isPrivate: true,
    }));
  }
}
