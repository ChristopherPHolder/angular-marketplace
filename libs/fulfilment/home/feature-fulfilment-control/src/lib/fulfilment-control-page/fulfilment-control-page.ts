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
import { HomeStore } from '@marketplace/fulfilment/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/home',
    label: 'Orders to fulfil',
    hint: 'Paid and not yet sent, oldest first.',
  },
  {
    path: 'fulfilment/home/create-a-manual-order',
    label: 'Create a manual order',
    hint: 'For a phone call or a replacement that skipped checkout.',
  },
  {
    path: 'fulfilment/home/reassign-orders-in-bulk',
    label: 'Reassign orders in bulk',
    hint: 'Shift work when one place is snowed under.',
  },
];

/** Backlog, late orders and today’s cut-offs. */
@Component({
  selector: 'fulfilment-fulfilment-control-page',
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
  templateUrl: './fulfilment-control-page.html',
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
export class FulfilmentControlPage {
  private readonly store = inject(HomeStore);

  protected readonly shipments = this.store.shipments(() => REQUEST);
  protected readonly total = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fulfilment control',
      description: 'Backlog, late orders and today’s cut-offs.',
      isPrivate: true,
    }));
  }
}
