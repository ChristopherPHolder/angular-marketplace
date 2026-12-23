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
import { RentalRow } from '@marketplace/entities/rental/ui';
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'reserved', label: 'Reserved' },
  { status: 'out', label: 'Picked up' },
  { status: 'late', label: 'Late' },
  { status: 'returned', label: 'Returned' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/late-returns',
    label: 'Late rentals',
    hint: 'What is overdue, longest first.',
  },
  {
    path: 'rentals/late-returns/send-a-late-reminder',
    label: 'Send a late reminder',
    hint: 'A friendly word usually brings things back the same day.',
  },
  {
    path: 'rentals/late-returns/waive-a-late-fee',
    label: 'Waive a late fee',
    hint: 'Let it go when there was a good reason.',
  },
];

/** When and where returns run late. */
@Component({
  selector: 'rentals-lateness-trends-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RentalRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './lateness-trends-page.html',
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
export class LatenessTrendsPage {
  private readonly store = inject(LateReturnsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    reserved: this.store.count({ status: 'reserved' }),
    out: this.store.count({ status: 'out' }),
    late: this.store.count({ status: 'late' }),
    returned: this.store.count({ status: 'returned' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Lateness trends',
      description: 'When and where returns run late.',
      isPrivate: true,
    }));
  }
}
