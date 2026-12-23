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
import { ItemRow } from '@marketplace/entities/item/ui';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/cross-sell',
    label: 'Product pairings',
    hint: 'Which goods are suggested together, and why.',
  },
  {
    path: 'merchandising/cross-sell/pair-products',
    label: 'Pair products',
    hint: 'Suggest one thing to whoever looks at another.',
  },
  {
    path: 'merchandising/cross-sell/import-pairings',
    label: 'Import pairings',
    hint: 'Bring pairings from a spreadsheet instead of typing each.',
  },
];

/** What people buy together without being asked. */
@Component({
  selector: 'merchandising-basket-affinity-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './basket-affinity-page.html',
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
export class BasketAffinityPage {
  private readonly store = inject(CrossSellStore);

  protected readonly items = this.store.items(() => REQUEST);
  protected readonly total = computed(() =>
    this.items.hasValue() ? this.items.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Basket affinity',
      description: 'What people buy together without being asked.',
      isPrivate: true,
    }));
  }
}
