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
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'reserved', label: 'Reserved' },
  { status: 'out', label: 'Picked up' },
  { status: 'late', label: 'Late' },
  { status: 'returned', label: 'Returned' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/asset-returns',
    label: 'Assets to check in',
    hint: 'What is due back and not yet looked at.',
  },
  {
    path: 'rentals/asset-returns/check-in-an-asset',
    label: 'Check in an asset',
    hint: 'Look over the asset and close the rental.',
  },
  {
    path: 'rentals/asset-returns/schedule-cleaning',
    label: 'Schedule cleaning',
    hint: 'Get an asset ready for the next renter.',
  },
];

/** How long from return until it can go out again. */
@Component({
  selector: 'rentals-turnaround-time-page',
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
  templateUrl: './turnaround-time-page.html',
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
export class TurnaroundTimePage {
  private readonly store = inject(AssetReturnsStore);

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
      title: 'Turnaround time',
      description: 'How long from return until it can go out again.',
      isPrivate: true,
    }));
  }
}
