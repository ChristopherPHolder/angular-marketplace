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
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'doing', label: 'In progress' },
  { status: 'waiting', label: 'Waiting' },
  { status: 'done', label: 'Done' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quality/corrective-actions',
    label: 'Corrective actions',
    hint: 'Actions underway and overdue.',
  },
  {
    path: 'quality/corrective-actions/open-a-corrective-action',
    label: 'Open a corrective action',
    hint: 'Name the cause and what will change.',
  },
  {
    path: 'quality/corrective-actions/verify-an-action',
    label: 'Verify an action',
    hint: 'Look for proof that the change works.',
  },
];

/** Whether fixed faults stayed fixed. */
@Component({
  selector: 'quality-action-effectiveness-page',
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
  templateUrl: './action-effectiveness-page.html',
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
export class ActionEffectivenessPage {
  private readonly store = inject(CorrectiveActionsStore);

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
      title: 'Action effectiveness',
      description: 'Whether fixed faults stayed fixed.',
      isPrivate: true,
    }));
  }
}
