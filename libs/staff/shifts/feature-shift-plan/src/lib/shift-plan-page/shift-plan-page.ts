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
import { ShiftRow } from '@marketplace/entities/shift/ui';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Nobody yet' },
  { status: 'planned', label: 'Planned' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'offered', label: 'To swap' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'staff/shifts/plan-a-shift',
    label: 'Plan a shift',
    hint: 'Say what work, which team, and from when to when.',
  },
];

/** The next shifts, and which are still open. */
@Component({
  selector: 'staff-shift-plan-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ShiftRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './shift-plan-page.html',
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
export class ShiftPlanPage {
  private readonly store = inject(ShiftsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    planned: this.store.count({ status: 'planned' }),
    confirmed: this.store.count({ status: 'confirmed' }),
    offered: this.store.count({ status: 'offered' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Shift plan',
      description: 'The next shifts, and which are still open.',
      isPrivate: true,
    }));
  }
}
