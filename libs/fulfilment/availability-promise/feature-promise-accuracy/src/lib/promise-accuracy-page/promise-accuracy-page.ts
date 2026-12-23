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
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/availability-promise',
    label: 'Availability pools',
    hint: 'Stock set aside by channel and place.',
  },
  {
    path: 'fulfilment/availability-promise/set-safety-stock',
    label: 'Set safety stock',
    hint: 'Keep a little aside against miscounts.',
  },
  {
    path: 'fulfilment/availability-promise/block-stock-for-a-channel',
    label: 'Block stock for a channel',
    hint: 'Reserve pieces for a launch or a partner.',
  },
];

/** How often the promised day was kept. */
@Component({
  selector: 'fulfilment-promise-accuracy-page',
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
  templateUrl: './promise-accuracy-page.html',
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
export class PromiseAccuracyPage {
  private readonly store = inject(AvailabilityPromiseStore);

  protected readonly orders = this.store.orders(() => REQUEST);
  protected readonly total = computed(() =>
    this.orders.hasValue() ? this.orders.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Promise accuracy',
      description: 'How often the promised day was kept.',
      isPrivate: true,
    }));
  }
}
