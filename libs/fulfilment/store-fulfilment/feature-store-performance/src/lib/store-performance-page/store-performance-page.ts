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
import { StoreRow } from '@marketplace/entities/store/ui';
import { StoreFulfilmentStore } from '@marketplace/fulfilment/store-fulfilment/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/store-fulfilment',
    label: 'Store orders',
    hint: 'What a shop has to pick today.',
  },
  {
    path: 'fulfilment/store-fulfilment/reject-a-store-order',
    label: 'Reject a store order',
    hint: 'Say quickly when the shelf is empty.',
  },
  {
    path: 'fulfilment/store-fulfilment/hand-over-to-a-courier',
    label: 'Hand over to a courier',
    hint: 'Record who took the parcel and when.',
  },
];

/** Pick times, rejections and handovers per shop. */
@Component({
  selector: 'fulfilment-store-performance-page',
  imports: [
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
    StoreRow,
    TextPipe,
  ],
  templateUrl: './store-performance-page.html',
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
export class StorePerformancePage {
  private readonly store = inject(StoreFulfilmentStore);

  protected readonly stores = this.store.stores(() => REQUEST);
  protected readonly total = computed(() =>
    this.stores.hasValue() ? this.stores.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Store performance',
      description: 'Pick times, rejections and handovers per shop.',
      isPrivate: true,
    }));
  }
}
