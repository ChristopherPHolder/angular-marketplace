import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { AddressCard } from '@marketplace/entities/address/ui';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/delivery-points',
    label: 'Delivery points',
    hint: 'Docks, desks and depots where your company receives.',
  },
  {
    path: 'procurement/delivery-points/add-a-delivery-point',
    label: 'Add a delivery point',
    hint: 'Somewhere new to receive goods.',
  },
  {
    path: 'procurement/delivery-points/book-a-delivery-slot',
    label: 'Book a delivery slot',
    hint: 'Reserve a time at the dock before the truck sets off.',
  },
];

/** Which points get the most deliveries. */
@Component({
  selector: 'procurement-delivery-point-usage-page',
  imports: [
    AddressCard,
    Arrangement,
    Each,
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
  templateUrl: './delivery-point-usage-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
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
export class DeliveryPointUsagePage {
  private readonly store = inject(DeliveryPointsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Delivery point usage',
      description: 'Which points get the most deliveries.',
      isPrivate: true,
    }));
  }
}
