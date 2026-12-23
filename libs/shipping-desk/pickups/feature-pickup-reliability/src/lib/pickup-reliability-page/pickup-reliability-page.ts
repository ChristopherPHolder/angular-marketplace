import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/pickups',
    label: 'Carrier pickups',
    hint: 'Booked collections, soonest first.',
  },
  {
    path: 'shipping-desk/pickups/book-a-pickup',
    label: 'Book a pickup',
    hint: 'Somebody comes and takes the parcels.',
  },
  {
    path: 'shipping-desk/pickups/change-a-pickup-window',
    label: 'Change a pickup window',
    hint: 'When the dock isn’t ready.',
  },
];

/** How often carriers came in their window. */
@Component({
  selector: 'shipping-desk-pickup-reliability-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ShipmentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './pickup-reliability-page.html',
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
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class PickupReliabilityPage {
  private readonly store = inject(PickupsStore);

  protected readonly shipments = this.store.shipments(() => REQUEST);
  protected readonly total = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Pickup reliability',
      description: 'How often carriers came in their window.',
      isPrivate: true,
    }));
  }
}
