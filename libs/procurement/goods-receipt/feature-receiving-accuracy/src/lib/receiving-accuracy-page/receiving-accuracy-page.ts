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
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'preparing', label: 'Being prepared' },
  { status: 'sent', label: 'On its way' },
  { status: 'delayed', label: 'Delayed' },
  { status: 'out-for-delivery', label: 'Arrives today' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/goods-receipt',
    label: 'Expected receipts',
    hint: 'Deliveries on their way, soonest first.',
  },
  {
    path: 'procurement/goods-receipt/record-a-receipt',
    label: 'Record a receipt',
    hint: 'Count what came and note anything wrong.',
  },
  {
    path: 'procurement/goods-receipt/report-a-short-delivery',
    label: 'Report a short delivery',
    hint: 'Fewer arrived than you ordered? Say how many.',
  },
];

/** How often deliveries match the order. */
@Component({
  selector: 'procurement-receiving-accuracy-page',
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
  templateUrl: './receiving-accuracy-page.html',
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
export class ReceivingAccuracyPage {
  private readonly store = inject(GoodsReceiptStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    preparing: this.store.count({ status: 'preparing' }),
    sent: this.store.count({ status: 'sent' }),
    delayed: this.store.count({ status: 'delayed' }),
    'out-for-delivery': this.store.count({ status: 'out-for-delivery' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Receiving accuracy',
      description: 'How often deliveries match the order.',
      isPrivate: true,
    }));
  }
}
