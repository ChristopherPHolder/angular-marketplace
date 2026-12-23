import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { RepairRow } from '@marketplace/entities/repair/ui';
import { TodayStore } from '@marketplace/repairs/today/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'received', label: 'Received' },
  { status: 'diagnosed', label: 'Waiting for a yes' },
  { status: 'working', label: 'In work' },
  { status: 'ready', label: 'Ready to collect' },
] as const;

/** What is on the benches, and what was promised for today. */
@Component({
  selector: 'repairs-workshop-today-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    RepairRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './workshop-today-page.html',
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
    section {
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
export class WorkshopTodayPage {
  private readonly store = inject(TodayStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    received: this.store.count({ status: 'received' }),
    diagnosed: this.store.count({ status: 'diagnosed' }),
    working: this.store.count({ status: 'working' }),
    ready: this.store.count({ status: 'ready' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Workshop today',
      description: 'What is on the benches, and what was promised for today.',
      isPrivate: true,
    }));
  }
}
