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
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'reserved', label: 'Reserved' },
  { status: 'out', label: 'Picked up' },
  { status: 'late', label: 'Late' },
  { status: 'returned', label: 'Returned' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/handovers',
    label: 'Handovers today',
    hint: 'Who picks up today, and what has to be ready.',
  },
  {
    path: 'rentals/handovers/record-a-handover',
    label: 'Record a handover',
    hint: 'Note the condition while the renter stands next to you.',
  },
  {
    path: 'rentals/handovers/report-missing-parts',
    label: 'Report missing parts',
    hint: 'A key, a cable or a whole attachment did not come back.',
  },
];

/** Whether people pick up and bring back on time. */
@Component({
  selector: 'rentals-handover-punctuality-page',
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
  templateUrl: './handover-punctuality-page.html',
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
export class HandoverPunctualityPage {
  private readonly store = inject(HandoversStore);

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
      title: 'Handover punctuality',
      description: 'Whether people pick up and bring back on time.',
      isPrivate: true,
    }));
  }
}
