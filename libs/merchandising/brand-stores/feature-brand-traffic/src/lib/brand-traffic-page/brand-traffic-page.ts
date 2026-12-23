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
import { CollectionRow } from '@marketplace/entities/collection/ui';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/brand-stores',
    label: 'Brand stores',
    hint: 'Brands with their own front door.',
  },
  {
    path: 'merchandising/brand-stores/open-a-brand-store',
    label: 'Open a brand store',
    hint: 'Give a brand its own page with its own order.',
  },
  {
    path: 'merchandising/brand-stores/arrange-brand-modules',
    label: 'Arrange brand modules',
    hint: 'Decide what a visitor to the brand sees first.',
  },
];

/** Where visitors to brand stores come from and what they buy. */
@Component({
  selector: 'merchandising-brand-traffic-page',
  imports: [
    CollectionRow,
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
  templateUrl: './brand-traffic-page.html',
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
export class BrandTrafficPage {
  private readonly store = inject(BrandStoresStore);

  protected readonly collections = this.store.collections(() => REQUEST);
  protected readonly total = computed(() =>
    this.collections.hasValue() ? this.collections.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Brand traffic',
      description:
        'Where visitors to brand stores come from and what they buy.',
      isPrivate: true,
    }));
  }
}
