import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
} from '@marketplace/entities/collection/model';
import { CollectionWays } from '@marketplace/entities/collection/ui';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { LookbooksPageTable } from '../lookbooks-page-table/lookbooks-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-followers', label: 'Followers: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: COLLECTION_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: COLLECTION_KIND_OPTIONS },
];

/** Sets of pictures that tell one story. */
@Component({
  selector: 'merchandising-lookbooks-page',
  imports: [
    CollectionWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    LookbooksPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './lookbooks-page.html',
})
export class LookbooksPage {
  private readonly store = inject(VisualStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'kind'],
  });
  protected readonly collections = this.store.collections(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Lookbooks',
      description: 'Sets of pictures that tell one story.',
      isPrivate: true,
    }));
  }
}
