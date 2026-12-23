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
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'visible', label: 'Visible' },
  { status: 'hidden', label: 'Hidden' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/assortment-gaps',
    label: 'Assortment gaps',
    hint: 'Categories with more searches than listings.',
  },
  {
    path: 'seller-relations/assortment-gaps/request-sellers-for-a-gap',
    label: 'Request sellers for a gap',
    hint: 'Ask for sellers where buyers leave empty-handed.',
  },
  {
    path: 'seller-relations/assortment-gaps/assign-a-gap',
    label: 'Assign a gap',
    hint: 'A gap without a name stays open.',
  },
];

/** The searches that found nothing, ranked. */
@Component({
  selector: 'seller-relations-demand-without-supply-page',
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
  templateUrl: './demand-without-supply-page.html',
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
export class DemandWithoutSupplyPage {
  private readonly store = inject(AssortmentGapsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    visible: this.store.count({ status: 'visible' }),
    hidden: this.store.count({ status: 'hidden' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Demand without supply',
      description: 'The searches that found nothing, ranked.',
      isPrivate: true,
    }));
  }
}
