import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ShiftRow } from '@marketplace/entities/shift/ui';
import { TodayStore } from '@marketplace/staff/today/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Nobody yet' },
  { status: 'planned', label: 'Planned' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'offered', label: 'To swap' },
] as const;

/** Your shift, your tasks, and what changed since yesterday. */
@Component({
  selector: 'staff-my-work-day-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    ShiftRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './my-work-day-page.html',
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
export class MyWorkDayPage {
  private readonly store = inject(TodayStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    planned: this.store.count({ status: 'planned' }),
    confirmed: this.store.count({ status: 'confirmed' }),
    offered: this.store.count({ status: 'offered' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'My work day',
      description: 'Your shift, your tasks, and what changed since yesterday.',
      isPrivate: true,
    }));
  }
}
