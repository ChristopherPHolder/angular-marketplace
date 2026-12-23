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
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/assortment',
    label: 'Assortment plans',
    hint: 'What is meant to be on offer, by range and season.',
  },
  {
    path: 'merchandising/assortment/build-an-assortment',
    label: 'Build an assortment',
    hint: 'Set out the ranges you want to carry next season.',
  },
  {
    path: 'merchandising/assortment/drop-a-range',
    label: 'Drop a range',
    hint: 'Stop buying a range, and decide what happens to the rest.',
  },
];

/** Where the choice is wide, and where shoppers find too little. */
@Component({
  selector: 'merchandising-assortment-breadth-page',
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
  templateUrl: './assortment-breadth-page.html',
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
export class AssortmentBreadthPage {
  private readonly store = inject(AssortmentStore);

  protected readonly items = this.store.items(() => REQUEST);
  protected readonly total = computed(() =>
    this.items.hasValue() ? this.items.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Assortment breadth',
      description:
        'Where the choice is wide, and where shoppers find too little.',
      isPrivate: true,
    }));
  }
}
