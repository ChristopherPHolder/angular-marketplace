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
import { RouteRow } from '@marketplace/entities/route/ui';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'driving', label: 'Under way' },
  { status: 'finished', label: 'Finished' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rentals/delivery-runs',
    label: 'Rental deliveries',
    hint: 'The runs planned for delivery and pickup.',
  },
  {
    path: 'rentals/delivery-runs/schedule-a-delivery-run',
    label: 'Schedule a delivery run',
    hint: 'Put deliveries and pickups on one trip.',
  },
  {
    path: 'rentals/delivery-runs/assign-a-driver',
    label: 'Assign a driver',
    hint: 'Give a run to somebody who is free and may drive the van.',
  },
];

/** How full the drivers and vans are this week. */
@Component({
  selector: 'rentals-delivery-load-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RouteRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './delivery-load-page.html',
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
export class DeliveryLoadPage {
  private readonly store = inject(DeliveryRunsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    driving: this.store.count({ status: 'driving' }),
    finished: this.store.count({ status: 'finished' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Delivery load',
      description: 'How full the drivers and vans are this week.',
      isPrivate: true,
    }));
  }
}
