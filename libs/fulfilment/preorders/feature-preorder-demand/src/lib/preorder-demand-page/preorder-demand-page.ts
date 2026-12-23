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
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/preorders',
    label: 'Preorder campaigns',
    hint: 'Goods people can order ahead.',
  },
  {
    path: 'fulfilment/preorders/open-a-preorder',
    label: 'Open a preorder',
    hint: 'Sell ahead, without promising more than will come.',
  },
  {
    path: 'fulfilment/preorders/allocate-arriving-stock',
    label: 'Allocate arriving stock',
    hint: 'Decide who is served first when the truck is short.',
  },
];

/** Orders against expected supply. */
@Component({
  selector: 'fulfilment-preorder-demand-page',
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
  templateUrl: './preorder-demand-page.html',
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
export class PreorderDemandPage {
  private readonly store = inject(PreordersStore);

  protected readonly orders = this.store.orders(() => REQUEST);
  protected readonly total = computed(() =>
    this.orders.hasValue() ? this.orders.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Preorder demand',
      description: 'Orders against expected supply.',
      isPrivate: true,
    }));
  }
}
