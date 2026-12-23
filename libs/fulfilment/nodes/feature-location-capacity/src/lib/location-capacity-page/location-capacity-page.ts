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
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/nodes',
    label: 'Fulfilment locations',
    hint: 'Every place that can ship, and whether it is open.',
  },
  {
    path: 'fulfilment/nodes/add-a-location',
    label: 'Add a location',
    hint: 'Bring a warehouse or shop into the network.',
  },
  {
    path: 'fulfilment/nodes/pause-a-location',
    label: 'Pause a location',
    hint: 'For a stocktake, a broken door or a storm.',
  },
];

/** How full each place is today and this week. */
@Component({
  selector: 'fulfilment-location-capacity-page',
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
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './location-capacity-page.html',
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
export class LocationCapacityPage {
  private readonly store = inject(NodesStore);

  protected readonly stockItems = this.store.stockItems(() => REQUEST);
  protected readonly total = computed(() =>
    this.stockItems.hasValue() ? this.stockItems.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Location capacity',
      description: 'How full each place is today and this week.',
      isPrivate: true,
    }));
  }
}
