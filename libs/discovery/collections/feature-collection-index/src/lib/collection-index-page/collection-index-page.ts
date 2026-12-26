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
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import {
  COLLECTION_KIND,
  COLLECTION_KIND_OPTIONS,
} from '@marketplace/entities/collection/model';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-followers', label: 'Followers: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: COLLECTION_KIND_OPTIONS },
];

/** Put together by people who know what they like. */
@Component({
  selector: 'discovery-collection-index-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    KindTile,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './collection-index-page.html',
})
export class CollectionIndexPage {
  protected readonly collectionKind = COLLECTION_KIND;
  private readonly store = inject(CollectionsStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['kind'],
    always: { status: 'published' },
    pageSize: 24,
  });
  protected readonly list = keepShowing(this.store.list(this.address.request));
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Collections',
      description: 'Put together by people who know what they like.',
    }));
  }
}
