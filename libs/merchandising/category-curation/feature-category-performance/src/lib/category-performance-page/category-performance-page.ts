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
import { CategoryRow } from '@marketplace/entities/category/ui';
import { CategoryCurationStore } from '@marketplace/merchandising/category-curation/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'visible', label: 'Visible' },
  { status: 'hidden', label: 'Hidden' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/category-curation',
    label: 'Curated categories',
    hint: 'Categories where somebody chose the order by hand.',
  },
  {
    path: 'merchandising/category-curation/pin-listings',
    label: 'Pin listings',
    hint: 'Hold chosen listings at the top, whatever the ranking would do.',
  },
  {
    path: 'merchandising/category-curation/bury-listings',
    label: 'Bury listings',
    hint: 'Push weak offers to the end without taking them off the market.',
  },
];

/** Views, sales and dead ends, category by category. */
@Component({
  selector: 'merchandising-category-performance-page',
  imports: [
    CategoryRow,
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
  templateUrl: './category-performance-page.html',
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
export class CategoryPerformancePage {
  private readonly store = inject(CategoryCurationStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    visible: this.store.count({ status: 'visible' }),
    hidden: this.store.count({ status: 'hidden' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Category performance',
      description: 'Views, sales and dead ends, category by category.',
      isPrivate: true,
    }));
  }
}
