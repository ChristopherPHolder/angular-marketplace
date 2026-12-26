import { Component, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindTile } from '@marketplace/core/kinds/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CATEGORY_KIND } from '@marketplace/entities/category/model';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];

/** All categories, from the broadest to the most particular. */
@Component({
  selector: 'discovery-category-index-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    KindTile,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './category-index-page.html',
})
export class CategoryIndexPage {
  protected readonly categoryKind = CATEGORY_KIND;
  private readonly store = inject(CategoriesStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    pageSize: 24,
  });
  protected readonly list = keepShowing(this.store.list(this.address.request));
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'All categories',
      description: 'All categories, from the broadest to the most particular.',
    }));
  }
}
