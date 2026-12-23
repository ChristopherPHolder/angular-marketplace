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
import { FreightStore } from '@marketplace/shipping-desk/freight/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/freight',
    label: 'Freight bookings',
    hint: 'Loads booked and on the road.',
  },
  {
    path: 'shipping-desk/freight/request-a-freight-quote',
    label: 'Request a freight quote',
    hint: 'Describe the load once, compare several answers.',
  },
  {
    path: 'shipping-desk/freight/book-a-freight-slot',
    label: 'Book a freight slot',
    hint: 'A time at the dock, so the truck doesn’t wait.',
  },
];

/** What heavy goods cost to move. */
@Component({
  selector: 'shipping-desk-freight-spend-page',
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
  templateUrl: './freight-spend-page.html',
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
export class FreightSpendPage {
  private readonly store = inject(FreightStore);

  protected readonly shipments = this.store.shipments(() => REQUEST);
  protected readonly total = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Freight spend',
      description: 'What heavy goods cost to move.',
      isPrivate: true,
    }));
  }
}
