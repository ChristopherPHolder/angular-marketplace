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
import { BookingRow } from '@marketplace/entities/booking/ui';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'requested', label: 'Requested' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'completed', label: 'Completed' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/availability-calendar',
    label: 'Reservations ahead',
    hint: 'The coming reservations, soonest first.',
  },
  {
    path: 'rentals/availability-calendar/reserve-an-asset',
    label: 'Reserve an asset',
    hint: 'Hold something for the days you need it.',
  },
  {
    path: 'rentals/availability-calendar/block-dates',
    label: 'Block dates',
    hint: 'Keep an asset off the calendar, for repairs or your own use.',
  },
];

/** How full the coming weeks are. */
@Component({
  selector: 'rentals-occupancy-page',
  imports: [
    BookingRow,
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
  templateUrl: './occupancy-page.html',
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
export class OccupancyPage {
  private readonly store = inject(AvailabilityCalendarStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    requested: this.store.count({ status: 'requested' }),
    confirmed: this.store.count({ status: 'confirmed' }),
    completed: this.store.count({ status: 'completed' }),
    declined: this.store.count({ status: 'declined' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Occupancy',
      description: 'How full the coming weeks are.',
      isPrivate: true,
    }));
  }
}
