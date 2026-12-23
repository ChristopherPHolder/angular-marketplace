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
import { OrderRow } from '@marketplace/entities/order/ui';
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/dropship',
    label: 'Direct shipments',
    hint: 'Orders sent on to suppliers.',
  },
  {
    path: 'fulfilment/dropship/send-an-order-to-a-supplier',
    label: 'Send an order to a supplier',
    hint: 'Pass an order on, with the day it must leave.',
  },
  {
    path: 'fulfilment/dropship/chase-a-shipment',
    label: 'Chase a shipment',
    hint: 'Ask where it is before the customer does.',
  },
];

/** Days from our order to their parcel. */
@Component({
  selector: 'fulfilment-supplier-speed-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderRow,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './supplier-speed-page.html',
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
export class SupplierSpeedPage {
  private readonly store = inject(DropshipStore);

  protected readonly orders = this.store.orders(() => REQUEST);
  protected readonly total = computed(() =>
    this.orders.hasValue() ? this.orders.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Supplier speed',
      description: 'Days from our order to their parcel.',
      isPrivate: true,
    }));
  }
}
